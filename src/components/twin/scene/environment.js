import * as THREE from "three";

// A small photo studio: overhead softbox, side strips and a blue strip behind.
const PANELS = [
  ["#ffffff", 4.5, [7, 2.6], [0, 6, 1]],
  ["#eaf4ff", 4.5, [1.2, 6], [-6, 2, 4]],
  ["#ffffff", 4, [1, 5], [6, 2, 3]],
  ["#1f7dff", 2.6, [9, 0.9], [0, 2.4, -6]],
];

export function studioEnvironment(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070a);
  for (const [color, power, size, position] of PANELS) {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(...size), material);
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  }
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture } = generator.fromScene(scene, 0.03);
  generator.dispose();
  return texture;
}

export function addLights(scene) {
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(1.6, 4, 2.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 1, far: 9 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.012;
  const rim = new THREE.DirectionalLight("#2f8dff", 1.5);
  rim.position.set(-1.8, 1.5, -3);
  scene.add(key, rim, new THREE.HemisphereLight("#bcd8ff", "#0a0e14", 0.5));
}

export function createFloor() {
  const disc = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 7),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
      fragmentShader: `varying vec2 vP;
        float line(float v, float w){ float d = abs(fract(v - .5) - .5); return 1. - smoothstep(0., fwidth(v) * w, d); }
        void main(){ float r = length(vP); float a = atan(vP.y, vP.x) / 6.2831853;
          float rings = line(r * 4., 1.2) * .16;
          float ticks = line(a * 72., 1.2) * step(1.25, r) * step(r, 1.31) * .5;
          float edge = (1. - smoothstep(0., .012, abs(r - 1.25))) * .4;
          float pool = exp(-r * r * 1.1) * .14;
          float fade = 1. - smoothstep(.9, 3., r);
          gl_FragColor = vec4(.1, .4, 1., (rings + ticks + edge + pool) * fade * .32); }`,
    }),
  );
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.6 }));
  shadow.position.z = 0.002;
  shadow.receiveShadow = true;
  const floor = new THREE.Group();
  floor.rotation.x = -Math.PI / 2;
  floor.add(disc, shadow);
  return floor;
}