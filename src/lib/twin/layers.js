// Ordered from the top of the shoe to the ground. `offset` is the exploded-view travel.
export const LAYERS = [
  { id: "upper", label: "Knit upper", offset: [0.06, 0.66, 0] },
  { id: "clip", label: "Heel clip", offset: [-0.34, 0.26, 0] },
  { id: "footbed", label: "Footbed", offset: [0, 0.44, 0] },
  { id: "film", label: "Sensor film", offset: [0, 0.24, 0] },
  { id: "plate", label: "Carbon plate", offset: [0, -0.14, 0] },
  { id: "midsole", label: "Foam midsole", offset: [0, -0.34, 0] },
  { id: "outsole", label: "Rubber outsole", offset: [0, -0.56, 0] },
];

export const VIEW_MODES = [
  { id: "exterior", label: "Exterior", hint: "The finished shoe. Hover a marker to see what sits beneath it." },
  { id: "interior", label: "Interior", hint: "The outer half is cut away, so you can see every module in its bay." },
  { id: "xray", label: "X-ray", hint: "Materials turn to glass. Hardware stays solid." },
  { id: "exploded", label: "Exploded", hint: "Seven layers lifted apart in assembly order." },
  { id: "sensors", label: "Sensors only", hint: "Just the electronics, in their true positions." },
];

export const VIEW_CONFIG = {
  exterior: { solid: 1, ghost: 0, explode: 0, cut: 0, camera: [0.45, 0.3, 1], distance: 1 },
  interior: { solid: 1, ghost: 0, explode: 0, cut: 1, camera: [0.12, 0.42, 1], distance: 0.94 },
  xray: { solid: 0, ghost: 1, explode: 0, cut: 0, camera: [0.4, 0.5, 1], distance: 0.98 },
  exploded: { solid: 1, ghost: 0, explode: 1, cut: 0, camera: [0.62, 0.3, 1], distance: 1.3 },
  sensors: { solid: 0, ghost: 0, explode: 0, cut: 0, camera: [0.4, 0.75, 1], distance: 0.88 },
};