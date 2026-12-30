// x runs heel (-1) to toe (1), z runs inner (-) to outer (+) side of a right shoe.
// at/width position each zone's load inside the stance phase; peak is walking kPa.
export const ZONES = [
  { id: "heelM", label: "Inner heel", x: -0.68, z: -0.085, at: 0.13, width: 0.13, peak: 225 },
  { id: "heelL", label: "Outer heel", x: -0.68, z: 0.085, at: 0.11, width: 0.12, peak: 235 },
  { id: "midL", label: "Outer midfoot", x: -0.18, z: 0.12, at: 0.42, width: 0.18, peak: 85 },
  { id: "metM", label: "Inner ball", x: 0.3, z: -0.185, at: 0.7, width: 0.16, peak: 240 },
  { id: "metC", label: "Centre ball", x: 0.36, z: 0, at: 0.67, width: 0.17, peak: 265 },
  { id: "metL", label: "Outer ball", x: 0.28, z: 0.185, at: 0.6, width: 0.17, peak: 170 },
  { id: "hallux", label: "Big toe", x: 0.7, z: -0.105, at: 0.84, width: 0.1, peak: 250 },
  { id: "toes", label: "Small toes", x: 0.66, z: 0.09, at: 0.8, width: 0.11, peak: 110 },
];

export const ACTIVITIES = [
  { id: "stand", label: "Stand", speed: 0, cadence: 0, stance: 1, impact: 0, load: 0.36, hr: 72, temp: 29.4, flex: 2, swing: 0, met: 1.3 },
  { id: "walk", label: "Walk", speed: 5.2, cadence: 112, stance: 0.62, impact: 1.3, load: 1, hr: 101, temp: 31.2, flex: 27, swing: 230, met: 3.6 },
  { id: "jog", label: "Jog", speed: 8.6, cadence: 156, stance: 0.43, impact: 3.1, load: 1.28, hr: 138, temp: 33.4, flex: 35, swing: 310, met: 8.3 },
  { id: "run", label: "Run", speed: 12.2, cadence: 172, stance: 0.34, impact: 4.9, load: 1.5, hr: 161, temp: 35, flex: 42, swing: 390, met: 11.8 },
];

export const PROFILES = [
  { id: "balanced", label: "Balanced stride", weights: [1, 1, 1, 1, 1, 1, 1, 1], roll: 5.5, impact: 1 },
  { id: "overpronation", label: "Inward roll", weights: [1.28, 0.7, 0.55, 1.42, 1, 0.58, 1.3, 0.7], roll: 14.5, impact: 1.05 },
  { id: "heel", label: "Heavy heel strike", weights: [1.62, 1.68, 1.1, 0.72, 0.74, 0.76, 0.7, 0.7], roll: 6.5, impact: 1.55 },
];