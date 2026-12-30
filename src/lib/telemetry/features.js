const mean = (list) => list.reduce((a, b) => a + b, 0) / (list.length || 1);

// Times (s) at which total load rises through the contact threshold, interpolated between samples.
function contacts(force, threshold, hz) {
  const times = [];
  for (let i = 1; i < force.length; i += 1) {
    if (force[i - 1] < threshold && force[i] >= threshold) times.push((i - 1 + (threshold - force[i - 1]) / (force[i] - force[i - 1])) / hz);
  }
  return times;
}

// Everything here is computed from the raw signal window; the activity setting is never read.
export function extractFeatures(sim, hz) {
  const force = sim._force;
  const threshold = Math.max(...force) * 0.08;
  const times = contacts(force, threshold, hz);
  const intervals = times.slice(1).map((time, i) => time - times[i]);
  const interval = mean(intervals);
  const cadence = intervals.length > 1 ? 120 / interval : 0;
  const spread = Math.sqrt(mean(intervals.map((value) => (value - interval) ** 2)));
  const sorted = [...sim._accel].sort((a, b) => b - a);
  const zones = sim.pressure.map((_, z) => mean(sim.zoneWindow.map((row) => row[z])));
  const total = zones.reduce((a, b) => a + b, 0) || 1;
  const inner = zones[0] + zones[3] + zones[6];
  const outer = zones[1] + zones[2] + zones[5] + zones[7];
  const contact = force.filter((value) => value > threshold).length / force.length;
  return {
    cadence,
    contact,
    contactMs: cadence ? contact * interval * 1000 : 0,
    variability: cadence ? (spread / interval) * 100 : 0,
    impact: mean(sorted.slice(0, Math.max(3, times.length))),
    flex: Math.max(...sim._flex),
    innerShare: (inner / (inner + outer)) * 100,
    heelShare: ((zones[0] + zones[1]) / total) * 100,
    speed: sim.speed,
    heartRate: sim.hr,
  };
}