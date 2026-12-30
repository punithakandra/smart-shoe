import { useTelemetry } from "@/hooks/use-telemetry";

const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const STATS = [
  { label: "Steps", read: (s) => s.steps.toLocaleString("en-US") },
  { label: "Distance", unit: "km", read: (s) => (s.distance / 1000).toFixed(2) },
  { label: "Calories", unit: "kcal", read: (s) => s.calories.toFixed(1) },
  { label: "Pace", unit: "/km", read: (s) => (s.speed < 1 ? "--:--" : clock(3600 / s.speed)) },
  { label: "Session", unit: "min", read: (s) => clock(s.elapsed) },
];

function Stat({ label, unit, read }) {
  const value = useTelemetry(read);
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
      <dd className="readout whitespace-nowrap text-2xl font-medium tracking-tight sm:text-3xl">{value} <span className="text-sm text-muted-foreground">{unit}</span></dd>
    </div>
  );
}

export default function SessionStrip() {
  const speed = useTelemetry((state) => state.speed.toFixed(1));
  return (
    <dl className="grid grid-cols-2 items-end gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-[1.9fr_repeat(5,1fr)]">
      <div className="col-span-2 flex flex-col-reverse sm:col-span-3 lg:col-span-1">
        <dt className="mt-2 text-sm text-muted-foreground">Current speed</dt>
        <dd className="readout text-7xl font-medium leading-none tracking-[-0.06em] sm:text-8xl">
          {speed}<span className="ml-3 text-lg tracking-normal text-muted-foreground">km/h</span>
        </dd>
      </div>
      {STATS.map((stat) => <Stat key={stat.label} {...stat} />)}
    </dl>
  );
}