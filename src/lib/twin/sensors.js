import { ZONES } from "@/lib/telemetry/zones";

const f = (value, digits = 0) => value.toFixed(digits);

// `reads` returns [label, value, unit] rows; `wave` names the live channel to plot.
export const SENSORS = [
  {
    id: "pressure",
    name: "Pressure sensor",
    part: "8-zone force-sensitive film",
    what: "Eight thin force-sensitive pads whose electrical resistance falls as the foot presses harder.",
    why: "Shows how load travels from heel to toe, which is the basis for step detection, balance and pressure analysis.",
    where: "On the sensor film directly under the footbed, from heel to toes.",
    reason: "Being right below the foot gives a clean signal. The zones follow the bony landmarks that carry the most load.",
    wave: { key: "force", max: 420 },
    reads: (s) => {
      const top = s.pressure.indexOf(Math.max(...s.pressure));
      return [
        ["Mean of 8 zones", f(s.pressure.reduce((a, b) => a + b, 0) / 8), "kPa"],
        ["Highest zone", f(s.pressure[top]), "kPa"],
        ["Location", ZONES[top].label, ""],
      ];
    },
  },
  {
    id: "accelerometer",
    name: "Accelerometer",
    part: "3-axis MEMS, ±16 g",
    what: "A micro-machined chip that measures acceleration along three axes.",
    why: "Captures each heel strike and the rhythm of movement, giving impact, step count and activity type.",
    where: "In the rear midsole, under the centre of the heel.",
    reason: "The heel meets the ground first when walking, so impact arrives here before foam and joints absorb it.",
    wave: { key: "accel", max: 9 },
    reads: (s) => [
      ["Vertical", f(s.accel[1], 2), "g"],
      ["Forward", f(s.accel[0], 2), "g"],
      ["Sideways", f(s.accel[2], 2), "g"],
    ],
  },
  {
    id: "gyroscope",
    name: "Gyroscope",
    part: "3-axis MEMS, ±2000 °/s",
    what: "A vibrating micro-structure that measures how fast the shoe rotates.",
    why: "Tracks foot pitch through the swing and inward or outward roll while the foot is on the ground.",
    where: "Forward of the processor, at the midfoot.",
    reason: "The midfoot is stiff and close to the shoe's centre, so it reports whole-foot rotation and not the bend of the toes.",
    wave: { key: "gyro", min: -420, max: 420 },
    reads: (s) => [
      ["Pitch rate", f(s.gyro), "°/s"],
      ["Foot pitch", f(s.pitch, 1), "°"],
      ["Inward roll", f(s.roll, 1), "°"],
    ],
  },
  {
    id: "temperature",
    name: "Temperature sensor",
    part: "Digital thermistor, ±0.1 °C",
    what: "A small thermistor whose resistance changes predictably with heat.",
    why: "Follows in-shoe climate and lets the processor correct the pressure film, which drifts as it warms.",
    where: "Beneath the toes, at the front of the sensor film.",
    reason: "The toe box is enclosed and collects heat and moisture, and it is far from the battery's own warmth.",
    wave: { key: "tempHistory", min: 26, max: 38 },
    reads: (s) => [
      ["In-shoe", f(s.temp, 1), "°C"],
      ["Since start", `+${f(Math.max(0, s.temp - s.tempStart), 1)}`, "°C"],
    ],
  },
  {
    id: "gps",
    name: "GPS module",
    part: "Multi-band GNSS receiver",
    what: "A satellite receiver that works out position and ground speed.",
    why: "Provides route and distance, and checks the stride-based speed estimate outdoors.",
    where: "Sandwiched inside the top of the tongue.",
    reason: "It is the highest surface facing the sky, with only knit above it. Lower down, the foot and ground would block the signal.",
    wave: { key: "speedHistory", max: 15 },
    reads: (s) => [
      ["Latitude", f(s.lat, 4), "°"],
      ["Longitude", f(s.lon, 4), "°"],
      ["Speed", f(s.speed, 1), "km/h"],
    ],
  },
  {
    id: "heart",
    name: "Heart rate sensor",
    part: "Optical PPG, green and infrared",
    what: "LEDs shine into the skin while a photodiode measures the light returned with each pulse of blood.",
    why: "Adds effort to the movement data, so pace can be judged against cardiovascular load.",
    where: "On the inner collar lining, behind the inner ankle.",
    reason: "The posterior tibial artery passes close to the skin here, and the padded collar holds the sensor steady.",
    wave: { key: "ppg", min: -0.2, max: 1.2 },
    reads: (s) => [
      ["Heart rate", f(s.hr), "bpm"],
      ["Share of max", f((s.hr / 195) * 100), "%"],
    ],
  },
  {
    id: "flex",
    name: "Flex sensor",
    part: "Resistive bend strip",
    what: "A flexible strip whose resistance rises as it bends.",
    why: "Measures how far the forefoot bends at push-off, a useful view of propulsion and shoe stiffness.",
    where: "Lengthwise under the ball of the foot.",
    reason: "The shoe bends most where the toes meet the foot. A strip crossing that line sees the largest change.",
    wave: { key: "flex", max: 50 },
    reads: (s) => [
      ["Bend angle", f(s.flex, 1), "°"],
      ["Phase", s.phaseLabel, ""],
    ],
  },
  {
    id: "bluetooth",
    name: "Bluetooth module",
    part: "BLE 5.3 radio and antenna",
    what: "A low-energy radio that sends processed readings to a phone or laptop.",
    why: "Streams live data without a cable while using very little power.",
    where: "Inside the outer side of the translucent heel clip.",
    reason: "Radio waves pass easily through the plastic clip, and the outer side faces away from the other leg, which would absorb signal.",
    wave: { key: "rssi", min: -80, max: -30 },
    reads: (s) => [
      ["Signal", f(s.link), "dBm"],
      ["Throughput", f(s.throughput, 1), "kB/s"],
    ],
  },
  {
    id: "battery",
    name: "Battery module",
    part: "Li-polymer cell, 3.7 V, 320 mAh",
    what: "A flat rechargeable cell with its own protection circuit.",
    why: "Powers every sensor, the processor and the radio.",
    where: "In the midsole bay between heel and arch.",
    reason: "Heel strike and toe-off mostly miss the arch, so the heaviest part sits in the best protected spot and keeps the shoe balanced.",
    wave: { key: "current", max: 40 },
    reads: (s) => [
      ["Charge", f(s.battery, 1), "%"],
      ["Voltage", f(3.45 + s.battery * 0.0072, 2), "V"],
      ["Draw", f(s.currentNow, 1), "mA"],
    ],
  },
];

export const PROCESSOR = {
  id: "mcu",
  name: "Central processor",
  part: "Low-power 32-bit microcontroller",
  what: "The small computer that samples every sensor, aligns the readings in time and extracts gait features.",
  why: "Processing on the shoe means short summaries go over the radio instead of raw data, which saves battery.",
  where: "In the midsole bay under the arch, beside the battery.",
  reason: "A central spot keeps wiring short to heel, forefoot and collar, and the carbon plate below spreads impact away from it.",
  wave: { key: "current", max: 40 },
  reads: (s) => [
    ["Sampling", "40", "Hz"],
    ["Cadence", f(s.features.cadence), "spm"],
    ["Steps", f(s.steps), ""],
  ],
};

export const MODULES = [...SENSORS, PROCESSOR];
export const moduleById = (id) => MODULES.find((module) => module.id === id);