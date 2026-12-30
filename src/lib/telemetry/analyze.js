// Nearest-prototype classifier: scaled distance to each class centre, then softmax.
const CLASSES = [
  { label: "Standing", centre: [0, 1, 1] },
  { label: "Walking", centre: [112, 0.58, 2.3] },
  { label: "Jogging", centre: [156, 0.41, 4] },
  { label: "Running", centre: [172, 0.33, 5.8] },
];
const SCALE = [11, 0.07, 1.3];

export function classify({ cadence, contact, impact }) {
  const point = [cadence, contact, impact];
  const scores = CLASSES.map(({ centre }) => -0.5 * centre.reduce((sum, value, i) => sum + ((point[i] - value) / SCALE[i]) ** 2, 0));
  const top = Math.max(...scores);
  const weights = scores.map((score) => Math.exp(score - top));
  const total = weights.reduce((a, b) => a + b, 0);
  return CLASSES.map(({ label }, i) => ({ label, p: weights[i] / total }));
}

export const mostLikely = (features) => classify(features).reduce((a, b) => (b.p > a.p ? b : a));

const level = (value, watch, high) => (value >= high ? "high" : value >= watch ? "watch" : "ok");

export function findings(f) {
  const moving = f.cadence > 0;
  const inward = f.innerShare - 52;
  const heelLimit = moving ? [33, 38] : [38, 45];
  const balance = level(Math.abs(inward), 8, 14);
  const heel = level(f.heelShare, ...heelLimit);
  const impact = level(f.impact, 6.8, 7.6);
  const rhythm = level(f.variability, 4, 7);
  return [
    {
      id: "balance", title: "Inner to outer balance", level: balance, value: f.innerShare, min: 20, max: 85, band: [44, 60], unit: "% inner",
      text: balance === "ok" ? "Load is shared evenly across the width of the foot." : `Load is concentrated on the ${inward > 0 ? "inner" : "outer"} edge of the foot.`,
      advice: balance === "ok" ? "Keep your current stance width and shoe support." : "Try single-leg balance work and slightly wider foot placement, then compare the pressure map again.",
    },
    {
      id: "heel", title: "Heel loading", level: heel, value: f.heelShare, min: 10, max: 75, band: [18, heelLimit[0]], unit: "% heel",
      text: heel === "ok" ? "Load moves from heel to forefoot in the expected proportion." : "The heel carries more than its usual share of each step.",
      advice: heel === "ok" ? "Continue rolling smoothly through the foot." : "Shorten your stride a little so the foot lands closer to your body.",
    },
    {
      id: "impact", title: "Landing impact", level: impact, value: f.impact, min: 0, max: 10, band: [1, 6.8], unit: "g peak",
      text: impact === "ok" ? "Peak impact is inside the reference band." : "Peak impact is above the reference band.",
      advice: impact === "ok" ? "Increase pace gradually to keep it there." : "Take quicker, lighter steps, and add easy days between hard sessions.",
    },
    {
      id: "rhythm", title: "Stride consistency", level: rhythm, value: f.variability, min: 0, max: 10, band: [0, 4], unit: "% variation",
      text: !moving ? "Start moving to measure stride timing." : rhythm === "ok" ? "Step timing is steady from one stride to the next." : "Step timing changes noticeably between strides.",
      advice: !moving ? "" : rhythm === "ok" ? "A steady rhythm is a good base for longer sessions." : "Hold one pace for two minutes, using a metronome if helpful.",
    },
  ];
}

export const LEVEL_LABEL = { ok: "In range", watch: "Watch", high: "Elevated" };
export const LEVEL_TEXT = { ok: "text-success", watch: "text-warning", high: "text-destructive" };