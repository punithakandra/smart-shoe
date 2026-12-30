import { ACTIVITIES, PROFILES, ZONES } from "./zones";
import { extractFeatures } from "./features";

const HZ = 40;
const WINDOW = HZ * 6;
const VISIBLE = HZ * 4;
const HISTORY = 90;
const CENTRE = [12.9763, 77.5929];
const bell = (x, centre, width) => Math.exp(-((x - centre) ** 2) / (2 * width * width));
const find = (list, id) => list.find((item) => item.id === id);

// Seeded so the server and the first browser render agree.
let seed = 7;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const noise = (size) => (random() - 0.5) * 2 * size;

export const routePoint = (metres) => {
  const a = (metres / 1240) * Math.PI * 2;
  const r = 1 + 0.16 * Math.sin(3 * a + 0.6) + 0.07 * Math.cos(5 * a);
  return [CENTRE[0] + 0.00155 * r * Math.sin(a), CENTRE[1] + 0.00205 * r * Math.cos(a)];
};

// Raw sample buffers live under `_name`; the published snapshot exposes them as `nameWave`.
const WAVES = ["force", "accel", "gyro", "flex", "ppg", "rssi", "current"];
const TRENDS = ["hrHistory", "speedHistory", "tempHistory"];

const fresh = (settings) => ({
  ...settings,
  elapsed: 0, clock: 0, phase: 0, beat: 0, cadence: 0, speed: 0, stance: 1, distance: 0, steps: 0, calories: 0,
  hr: 72, temp: 29.4, tempStart: 29.4, battery: 87, stridePace: 1,
  pressure: ZONES.map(() => 0), zoneWindow: [],
  ...Object.fromEntries([...WAVES, ...TRENDS].map((key) => [`_${key}`, []])),
});

let sim = fresh({ activity: "walk", profile: "balanced", paused: false });

function push(key, value, limit) {
  const list = sim[`_${key}`];
  list.push(value);
  if (list.length > limit) list.shift();
}

function step(dt) {
  const act = find(ACTIVITIES, sim.activity);
  const profile = find(PROFILES, sim.profile);
  const ease = (from, to, tau) => from + (to - from) * (1 - Math.exp(-dt / tau));
  sim.elapsed += dt;
  sim.speed = ease(sim.speed, act.speed, 1.6);
  sim.cadence = act.cadence ? ease(Math.max(sim.cadence, 70), act.cadence, 1.2) : 0;
  sim.stance = act.stance;
  sim.hr = ease(sim.hr, act.hr + Math.sin(sim.elapsed / 9) * 2.4, 16);
  sim.temp = ease(sim.temp, act.temp, 70);

  const previous = sim.phase;
  sim.phase += (sim.cadence / 120) * sim.stridePace * dt;
  if (Math.floor(previous * 2) !== Math.floor(sim.phase * 2)) sim.steps += 1;
  if (sim.phase >= 1) {
    sim.phase -= 1;
    sim.stridePace = 1 + noise(0.022);
  }
  sim.distance += (sim.speed / 3.6) * dt;
  sim.calories += ((act.met * 3.5 * 70) / 200 / 60) * dt;

  const moving = act.cadence > 0;
  const st = sim.phase / act.stance;
  const grounded = !moving || st < 1;
  sim.pressure = ZONES.map((zone, i) => {
    const shape = moving ? (grounded ? bell(st, zone.at, zone.width) : 0) : 0.72 + 0.06 * Math.sin(sim.elapsed * 0.9 + zone.x * 2);
    return Math.max(0, zone.peak * act.load * profile.weights[i] * shape * (1 + noise(0.035)));
  });
  const impact = act.impact * profile.impact * (bell(sim.phase, 0.035, 0.022) + bell(sim.phase, 1.035, 0.022));
  const swing = moving && !grounded ? (sim.phase - act.stance) / (1 - act.stance) : 0;
  const cycle = sim.phase * Math.PI * 2;
  sim.accel = [
    moving ? 0.35 * act.impact * Math.sin(cycle + 0.7) + noise(0.06) : noise(0.015),
    1 + impact + (moving ? 0.28 * Math.sin(cycle * 2) : 0) + noise(moving ? 0.07 : 0.012),
    moving ? 0.22 * act.impact * Math.sin(cycle + 2) + noise(0.05) : noise(0.012),
  ];
  sim.gyro = moving ? (grounded ? -act.swing * 0.75 * bell(st, 0.95, 0.12) : act.swing * Math.sin(swing * Math.PI * 1.25)) + noise(9) : noise(2);
  sim.pitch = moving ? (grounded ? 12 * bell(st, 0, 0.12) - 34 * bell(st, 1, 0.16) : -34 + 46 * Math.sin((swing * Math.PI) / 2)) : 0;
  sim.roll = moving ? (grounded ? profile.roll * bell(st, 0.45, 0.22) : 0) + noise(0.25) : profile.roll * 0.3 + noise(0.1);
  sim.flex = moving && grounded ? act.flex * bell(st, 0.86, 0.13) + noise(0.5) + 1 : 1.5 + noise(0.4);
  sim.phaseLabel = !moving ? "Standing" : !grounded ? "Swing" : st < 0.22 ? "Heel strike" : st < 0.62 ? "Midstance" : "Push-off";

  sim.beat = (sim.beat + (sim.hr / 60) * dt) % 1;
  sim.link = -46 - (grounded ? 0 : 5) + noise(1.6);
  sim.throughput = 3.2 + act.impact * 0.35 + noise(0.12);
  sim.currentNow = 14.5 + act.impact * 1.4 + 9 * bell((sim.elapsed * 2) % 1, 0.5, 0.09) + noise(0.5);
  sim.battery = Math.max(4, sim.battery - (sim.currentNow / 320 / 36) * dt);

  sim.zoneWindow.push(sim.pressure);
  if (sim.zoneWindow.length > WINDOW) sim.zoneWindow.shift();
  push("force", sim.pressure.reduce((a, b) => a + b, 0) / 8, WINDOW);
  push("accel", sim.accel[1], WINDOW);
  push("gyro", sim.gyro, WINDOW);
  push("flex", sim.flex, WINDOW);
  push("ppg", bell(sim.beat, 0.22, 0.09) + 0.35 * bell(sim.beat, 0.52, 0.1) + noise(0.03), WINDOW);
  push("rssi", sim.link, WINDOW);
  push("current", sim.currentNow, WINDOW);

  sim.clock += dt;
  if (sim.clock >= 1) {
    sim.clock -= 1;
    push("hrHistory", sim.hr, HISTORY);
    push("speedHistory", sim.speed, HISTORY);
    push("tempHistory", sim.temp, HISTORY);
    sim.features = extractFeatures(sim, HZ);
  }
}

function capture() {
  const [lat, lon] = routePoint(sim.distance);
  const out = { ...sim, lat, lon };
  for (const key of WAVES) out[`${key}Wave`] = sim[`_${key}`].slice(-VISIBLE);
  for (const key of TRENDS) out[`${key}Wave`] = sim[`_${key}`].slice();
  return out;
}

function advance(seconds) {
  const count = Math.round(seconds * HZ);
  for (let i = 0; i < count; i += 1) step(1 / HZ);
}

advance(95);
let snapshot = capture();
const initial = snapshot;
const listeners = new Set();
let timer = null;
let last = 0;
let debt = 0;

function publish() {
  snapshot = capture();
  listeners.forEach((listener) => listener());
}

function tick() {
  const now = performance.now();
  debt += Math.min(0.5, (now - last) / 1000);
  last = now;
  if (sim.paused) {
    debt = 0;
    return;
  }
  const count = Math.floor(debt * HZ);
  debt -= count / HZ;
  for (let i = 0; i < count; i += 1) step(1 / HZ);
  publish();
}

export const telemetry = {
  subscribe(listener) {
    listeners.add(listener);
    if (!timer) {
      last = performance.now();
      timer = setInterval(tick, 100);
    }
    return () => {
      listeners.delete(listener);
      if (!listeners.size) {
        clearInterval(timer);
        timer = null;
      }
    };
  },
  get: () => snapshot,
  getInitial: () => initial,
  configure(patch) {
    sim = { ...sim, ...patch };
    publish();
  },
  reset() {
    sim = fresh({ activity: sim.activity, profile: sim.profile, paused: false });
    advance(8);
    Object.assign(sim, { steps: 0, distance: 0, calories: 0, elapsed: 0 });
    publish();
  },
};