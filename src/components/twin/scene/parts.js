import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { labelTexture } from "./materials";

export const finish = (color, roughness = 0.5, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
export const gold = () => finish("#e9b765", 0.28, 1);
export const steel = () => finish("#cfd8e2", 0.25, 1);
export const board = () => finish("#0e3a66", 0.45, 0.15);
export const blackout = () => finish("#15191f", 0.38, 0.2);
export const lit = (color, power = 1.6) => finish("#05080c", 0.4, 0, { emissive: new THREE.Color(color), emissiveIntensity: power });

export function box(size, material, position = [0, 0, 0], radius = 0.006) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, Math.min(radius, Math.min(...size) / 2.1)), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  return mesh;
}

export function cylinder(radius, height, material, position = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 40), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  return mesh;
}

export function label(size, lines, position) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(...size), new THREE.MeshStandardMaterial({ map: labelTexture(lines), roughness: 0.5 }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(...position);
  return mesh;
}

// Rows of gold contacts along two sides of a board.
export function pins(width, depth, count, y = 0) {
  const group = new THREE.Group();
  const material = gold();
  for (let i = 0; i < count; i += 1) {
    const x = -width / 2 + (width * (i + 0.5)) / count;
    for (const side of [-1, 1]) group.add(box([(width / count) * 0.5, 0.008, 0.012], material, [x, y, (side * depth) / 2], 0.001));
  }
  return group;
}