import * as THREE from "three";

export const BLUE = new THREE.Color("#1fa8ff");
export const AMBER = new THREE.Color("#ffb03a");

export function ghostMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uAmount: { value: 0 }, uColor: { value: BLUE } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main(){ vec4 p = modelViewMatrix * vec4(position,1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform float uAmount; uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
      void main(){ float rim = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.6);
        gl_FragColor = vec4(mix(uColor, vec3(.8,.93,1.), rim * .45) * (rim * .5 + .008) * uAmount, 1.); }`,
  });
}

const HEX = `
  varying vec3 vObj, vObjN, vAxisX, vAxisY, vAxisZ; uniform vec3 uLining; float accentAmount;
  float hexCell(vec2 p){ vec2 r = vec2(1., 1.7320508); vec2 a = mod(p, r) - r*.5; vec2 b = mod(p - r*.5, r) - r*.5;
    vec2 g = abs(dot(a,a) < dot(b,b) ? a : b); return max(dot(g, normalize(r)), g.x); }`;

// Inner faces get a clean lining colour, and blue accents are pushed to neon.
const COLOUR = `
  vec2 axisDir = vObj.xz - vec2(clamp(vObj.x, -.6, .6), 0.);
  float inner = step(dot(normalize(axisDir + 1e-5), normalize(vObjN).xz), -.2);
  accentAmount = smoothstep(.08, .3, diffuseColor.b - diffuseColor.r) * (1. - inner);
  diffuseColor.rgb = mix(diffuseColor.rgb, uLining, inner);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0, .2, .95), accentAmount * .8);`;

// Fine hexagonal knit relief from the pattern's own slope, faded out before it can alias.
const knitRelief = (depth) => `{
  bool flatTop = abs(vObjN.y) > abs(vObjN.z); vec2 kp = (flatTop ? vObj.xz : vObj.xy) * 66.;
  float fade = (1. - smoothstep(.2, .7, length(fwidth(kp)))) * smoothstep(.45, .7, roughnessFactor);
  roughnessFactor = max(roughnessFactor, .34);
  float h = smoothstep(.2, .5, hexCell(kp));
  float hx = smoothstep(.2, .5, hexCell(kp + vec2(.06, 0.))) - h; float hy = smoothstep(.2, .5, hexCell(kp + vec2(0., .06))) - h;
  float power = ${depth.toFixed(3)} * fade * (1. - accentAmount);
  normal = normalize(normal + (vAxisX * hx + (flatTop ? vAxisZ : vAxisY) * hy) * power);
  diffuseColor.rgb *= 1. - h * .45 * fade * (1. - accentAmount); }`;

export function shellMaterial(source, { lining, knit = 0, glow = 0.5, roughness }) {
  const material = source.clone();
  material.metalness = 0;
  material.metalnessMap = null;
  if (roughness) {
    material.roughnessMap = null;
    material.roughness = roughness;
  }
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uLining = { value: new THREE.Color(lining) };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj, vObjN, vAxisX, vAxisY, vAxisZ;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position; vObjN = normal; vAxisX = normalMatrix[0]; vAxisY = normalMatrix[1]; vAxisZ = normalMatrix[2];");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${HEX}`)
      .replace("#include <map_fragment>", `#include <map_fragment>\n${COLOUR}`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n${knit ? knitRelief(knit) : ""}`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(.0, .3, 1.) * accentAmount * ${glow.toFixed(2)};`);
  };
  material.customProgramCacheKey = () => `${knit}/${glow}/${roughness}`;
  return material;
}

function canvasTexture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function carbonTexture() {
  const texture = canvasTexture(64, 64, (c) => {
    for (let i = 0; i < 16; i += 1) {
      const x = i % 4;
      const y = Math.floor(i / 4);
      c.fillStyle = (x + y) % 4 < 2 ? "#3a4048" : "#14171b";
      c.fillRect(x * 16, y * 16, 16, 16);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(26, 8);
  return texture;
}

export const labelTexture = ([title, detail]) =>
  canvasTexture(512, 320, (c) => {
    c.fillStyle = "#12171d";
    c.fillRect(0, 0, 512, 320);
    c.fillStyle = "#eaf4ff";
    c.font = "600 84px Archivo, sans-serif";
    c.fillText(title, 36, 145);
    c.globalAlpha = 0.65;
    c.font = "400 46px 'Geist Mono', monospace";
    c.fillText(detail, 36, 230);
  });