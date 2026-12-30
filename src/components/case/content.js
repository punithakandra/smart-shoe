export const STAGES = [
  { title: "Sense", items: ["Pressure, flex", "Motion, rotation", "Heart rate, heat", "GPS position"], detail: "Nine modules sit inside the shoe. In this concept their signals come from the gait model instead of physical parts." },
  { title: "Process", items: ["40 Hz sampling", "Time alignment", "Step detection"], detail: "The central processor lines up every channel on one clock, then counts ground contacts as they happen." },
  { title: "Transmit", items: ["Bluetooth LE", "Short summaries"], detail: "In a physical build, compact packets would travel by Bluetooth to a phone. Here the signals pass straight to the browser." },
  { title: "Analyse", items: ["Feature window", "Classifier", "Reference bands", "Language model"], detail: "A six-second window becomes measurable features, an activity label, findings and finally a written report." },
  { title: "Present", items: ["3D digital twin", "Live monitor", "AI analysis"], detail: "The same session feeds all three screens, so a change in one is reflected in the others." },
];

export const METHOD = [
  { title: "Choose the measurements", text: "Start from the questions a runner asks, then select the smallest set of sensors that can answer them." },
  { title: "Place the hardware", text: "Match each module to anatomy, impact and radio behaviour. Fit it inside the measured cavity of the 3D shoe." },
  { title: "Model the stride", text: "Generate the movement channels from one gait phase at 40 Hz, so pressure, rotation, bend and impact stay in step." },
  { title: "Extract features", text: "Use a six-second window to detect ground contacts and compute cadence, contact time, impact and load balance." },
  { title: "Classify and explain", text: "Score four activities with a transparent distance model, check reference bands, then have a language model explain the result." },
];

export const TECHNOLOGY = [
  ["3D twin", "Three.js, WebGL shaders, layered glTF model, outline post-processing"],
  ["Interface", "React, TanStack Start, Tailwind CSS"],
  ["Signal simulation", "JavaScript gait model, seeded noise, 40 Hz sampling"],
  ["Data analysis", "Sliding windows, contact detection, softmax classifier"],
  ["AI report", "Large language model with structured output, run on the server"],
  ["Mapping", "Leaflet with OpenStreetMap"],
];

export const FEATURES = [
  "Five viewing modes with seven layers you can remove",
  "Nine sensors and a processor, each explained in context",
  "Animated power and data flow between modules",
  "A live monitor driven by one consistent gait model",
  "Three gait patterns that change the analysis",
  "AI recommendations based on the current session",
];

export const BENEFITS = [
  ["Decide before building", "Sensor positions and data needs can be reviewed before any hardware is bought."],
  ["Test the analysis early", "Known gait patterns give the analysis a correct answer to be checked against."],
  ["Explain it to anyone", "People can see where a reading comes from and follow it all the way to a recommendation."],
];

export const SCOPE = {
  working: ["Interactive 3D model and layers", "Feature extraction and classifier", "AI-written report", "All interface controls"],
  simulated: ["Every sensor reading", "The runner and the route", "Battery and radio behaviour", "Component specifications"],
};