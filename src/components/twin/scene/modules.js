import * as THREE from "three";
import { ZONES } from "@/lib/telemetry/zones";
import { AMBER, BLUE } from "./materials";
import { footbedY } from "./profile";
import { blackout, board, box, cylinder, finish, gold, label, lit, pins, steel } from "./parts";

const assemble = (...parts) => new THREE.Group().add(...parts);

export const chip = (name, detail, size = 0.1) =>
  assemble(
    box([size * 1.5, 0.012, size * 1.4], board()),
    pins(size * 1.4, size * 1.4, 7, 0.004),
    box([size, 0.026, size * 0.9], blackout(), [0, 0.018, 0]),
    label([size * 0.9, size * 0.56], [name, detail], [0, 0.0318, 0]),
    box([0.012, 0.008, 0.012], lit("#1fa8ff"), [size * 0.63, 0.01, size * 0.55]),
  );

export function pressureFilm() {
  const group = new THREE.Group();
  const pads = ZONES.map((zone) => {
    const face = cylinder(0.05, 0.006, lit("#1fa8ff", 0.6), [0, 0.003, 0]);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.057, 0.0045, 10, 48), gold());
    ring.rotation.x = Math.PI / 2;
    const pad = assemble(face, ring);
    pad.position.set(zone.x, footbedY(zone.x) - 0.014, zone.z);
    group.add(pad);
    return face.material;
  });
  return { group, pads };
}

export const heartSensor = () =>
  assemble(
    cylinder(0.058, 0.014, blackout()),
    cylinder(0.05, 0.004, steel(), [0, 0.008, 0]),
    cylinder(0.044, 0.006, blackout(), [0, 0.009, 0]),
    cylinder(0.011, 0.006, lit("#39ff9a", 2.4), [-0.018, 0.012, 0]),
    cylinder(0.011, 0.006, lit("#ff4b5e", 1.8), [0.018, 0.012, 0]),
    box([0.016, 0.006, 0.016], steel(), [0, 0.012, 0.022], 0.002),
  );

function ribbon(points, width, lift, material) {
  const position = [];
  const index = [];
  points.forEach((p, i) => {
    position.push(p.x, p.y + lift, p.z - width, p.x, p.y + lift, p.z + width);
    if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  material.side = THREE.DoubleSide;
  return new THREE.Mesh(geometry, material);
}

export function flexStrip() {
  const curve = new THREE.CatmullRomCurve3([0.2, 0.32, 0.44, 0.56].map((x) => new THREE.Vector3(x, footbedY(x) - 0.04, 0.09)));
  const points = curve.getPoints(24);
  const metal = gold();
  const contacts = points.filter((_, i) => i % 2 === 0).map((p) => box([0.006, 0.004, 0.044], metal, [p.x, p.y + 0.005, p.z], 0.001));
  return assemble(ribbon(points, 0.032, 0, steel()), ribbon(points, 0.024, 0.003, blackout()), box([0.03, 0.018, 0.07], blackout(), [0.19, footbedY(0.19) - 0.04, 0.09]), ...contacts);
}

export const gpsReceiver = () =>
  assemble(
    box([0.15, 0.012, 0.15], board()),
    box([0.12, 0.024, 0.12], finish("#d9cdb8", 0.7), [0, 0.016, 0]),
    box([0.095, 0.003, 0.095], steel(), [0, 0.029, 0], 0.001),
    cylinder(0.007, 0.004, gold(), [0.018, 0.031, 0.008]),
  );

export function bluetoothRadio() {
  const metal = gold();
  const bars = Array.from({ length: 6 }, (_, i) => box([0.005, 0.004, 0.055], metal, [0.022 + i * 0.011, 0.007, 0], 0.001));
  const turns = Array.from({ length: 5 }, (_, i) => box([0.015, 0.004, 0.005], metal, [0.0275 + i * 0.011, 0.007, i % 2 ? 0.026 : -0.026], 0.001));
  return assemble(box([0.17, 0.01, 0.09], board()), box([0.075, 0.018, 0.07], steel(), [-0.035, 0.012, 0]), ...bars, ...turns);
}

export const batteryCell = () =>
  assemble(
    box([0.3, 0.052, 0.21], finish("#c9d2dc", 0.32, 0.85), [0, 0, 0], 0.018),
    label([0.21, 0.13], ["320 mAh", "3.7 V LI-PO"], [0.01, 0.0268, 0]),
    box([0.03, 0.04, 0.17], blackout(), [0.155, 0, 0]),
    box([0.018, 0.012, 0.02], lit(AMBER, 2), [0.165, 0.02, 0.05]),
    box([0.022, 0.014, 0.022], gold(), [0.168, 0.012, -0.03]),
    box([0.022, 0.014, 0.022], gold(), [0.168, 0.012, 0]),
  );

export function processorBoard() {
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.0025, 4, 4), lit(BLUE, 2.4));
  frame.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
  frame.position.set(0, 0.011, 0.01);
  return assemble(
    box([0.19, 0.014, 0.21], board()),
    pins(0.17, 0.21, 10, 0.004),
    box([0.1, 0.026, 0.1], blackout(), [0, 0.02, 0.01]),
    label([0.09, 0.056], ["S1 CORE", "40 HZ HUB"], [0, 0.0335, 0.01]),
    frame,
    box([0.03, 0.012, 0.02], steel(), [-0.055, 0.013, -0.08]),
    box([0.02, 0.012, 0.03], steel(), [0.055, 0.013, -0.08]),
  );
}