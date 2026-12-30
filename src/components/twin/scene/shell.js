import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { SHOE_MODEL } from "@/lib/assets";
import { LAYERS } from "@/lib/twin/layers";
import { carbonTexture, ghostMaterial, shellMaterial } from "./materials";
import { bayWidth, footbedY } from "./profile";

const FINISH = {
  upper: { lining: "#0c0e12", knit: 1.5, glow: 0.6 },
  clip: { lining: "#0a3aa8", glow: 0.22, roughness: 0.28 },
  footbed: { lining: "#101318", knit: 0.9, roughness: 0.9 },
  midsole: { lining: "#aab4bf", glow: 0.9, roughness: 0.62 },
  outsole: { lining: "#0c0e12", roughness: 0.82 },
};

// A thin sheet that follows the footbed curve, `drop` below it.
function sheet(drop, inset) {
  const steps = 90;
  const across = 10;
  const position = [];
  const uv = [];
  const index = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = -0.86 + (1.72 * i) / steps;
    for (let j = 0; j <= across; j += 1) {
      position.push(x, footbedY(x) - drop, ((j / across) * 2 - 1) * bayWidth(x) * inset + 0.012);
      uv.push(i / steps, j / across);
      if (i && j) {
        const a = i * (across + 1) + j;
        index.push(a - across - 2, a - across - 1, a - 1, a - across - 1, a, a - 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const coated = (options) => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...options });
const BUILT = {
  film: () => new THREE.Mesh(sheet(0.022, 1), coated({ color: "#0a2440", roughness: 0.8 })),
  plate: () => new THREE.Mesh(sheet(0.138, 0.94), coated({ map: carbonTexture(), roughness: 0.72 })),
};

export async function loadShell(cutPlane, onProgress) {
  const gltf = await new GLTFLoader().loadAsync(SHOE_MODEL, (event) => event.total && onProgress(event.loaded / event.total));
  const layers = {};
  for (const { id, offset } of LAYERS) {
    const scanned = gltf.scene.getObjectByName(id);
    const mesh = BUILT[id]?.() ?? new THREE.Mesh(scanned.geometry, shellMaterial(scanned.material, FINISH[id]));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.material.clippingPlanes = [cutPlane];
    const ghost = new THREE.Mesh(mesh.geometry, ghostMaterial());
    ghost.renderOrder = 10;
    layers[id] = { group: new THREE.Group().add(mesh, ghost), mesh, ghost, offset: new THREE.Vector3(...offset), solid: 0, haze: 0 };
  }
  return layers;
}