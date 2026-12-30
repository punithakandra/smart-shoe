import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutlinePass } from "three/examples/jsm/postprocessing/OutlinePass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { addLights, createFloor, studioEnvironment } from "./environment";

export function createRenderer(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;
  renderer.domElement.style.display = "block";
  host.appendChild(renderer.domElement);
  return renderer;
}

export function createStage(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#080a0d");
  scene.environment = studioEnvironment(renderer);
  addLights(scene);
  const floor = createFloor();
  const shoe = new THREE.Group();
  scene.add(floor, shoe);
  return { scene, floor, shoe, camera: new THREE.PerspectiveCamera(30, 1, 0.1, 40) };
}

export function createControls(camera, canvas, zoomable) {
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.06, enablePan: false, enableZoom: zoomable, minDistance: 1.5, maxDistance: 14, maxPolarAngle: Math.PI * 0.62, autoRotateSpeed: 0.9 });
  if (!zoomable) canvas.style.touchAction = "pan-y";
  return controls;
}

export function createComposer(renderer, scene, camera) {
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  const outline = new OutlinePass(new THREE.Vector2(1, 1), scene, camera);
  Object.assign(outline, { edgeStrength: 6, edgeGlow: 1, edgeThickness: 2.4 });
  outline.visibleEdgeColor.set("#38b6ff");
  outline.hiddenEdgeColor.set("#38b6ff");
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(outline);
  composer.addPass(new OutputPass());
  return { composer, outline };
}