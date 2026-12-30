import * as THREE from "three";
import { AMBER, BLUE } from "./materials";

const flowMaterial = (color, speed) =>
  new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uAmount: { value: 0 }, uColor: { value: color } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "varying float vT; void main(){ vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `uniform float uTime, uAmount; uniform vec3 uColor; varying float vT;
      void main(){ float pulse = pow(fract(vT * 2. - uTime * ${speed.toFixed(2)}), 7.);
        gl_FragColor = vec4(mix(uColor, vec3(1.), pulse * .6) * (.2 + pulse * 2.2) * uAmount, 1.); }`,
  });

function path(a, b, side) {
  const dip = Math.min(a.y, b.y) - 0.012;
  const rise = Math.abs(a.y - b.y) * 0.35;
  const middle = (t) => new THREE.Vector3(a.x + (b.x - a.x) * t, dip + rise * (a.y > b.y ? 1 - t : t), a.z + (b.z - a.z) * t + side);
  return new THREE.CatmullRomCurve3([new THREE.Vector3(a.x, a.y, a.z + side * 0.5), middle(0.3), middle(0.7), new THREE.Vector3(b.x, b.y, b.z + side * 0.5)]);
}

// Data runs from each module to the processor (blue); power runs from the battery to each module (amber).
export function createEnergy(ids) {
  const group = new THREE.Group();
  const links = [];
  const link = (from, to, kind, owner) => {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), kind === "data" ? flowMaterial(BLUE, 0.7) : flowMaterial(AMBER, 0.45));
    mesh.renderOrder = 12;
    mesh.frustumCulled = false;
    links.push({ mesh, from, to, kind, owner });
    group.add(mesh);
  };
  for (const id of ids) {
    if (id !== "mcu") link(id, "mcu", "data", id);
    if (id !== "battery") link("battery", id, "power", id);
  }
  const rebuild = (points) => {
    for (const { mesh, from, to, kind } of links) {
      mesh.geometry.dispose();
      mesh.geometry = new THREE.TubeGeometry(path(points[from], points[to], kind === "data" ? 0.028 : -0.028), 36, 0.0042, 6);
    }
  };
  return { group, links, rebuild };
}

export function isRelated(link, activeId) {
  if (!activeId) return true;
  if (activeId === "mcu") return link.kind === "data" || link.owner === "mcu";
  if (activeId === "battery") return link.kind === "power" || link.owner === "battery";
  return link.owner === activeId;
}