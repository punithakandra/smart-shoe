import WaveChart from "@/components/telemetry/WaveChart";

const LINES = [
  { label: "Heart rate", range: "60 to 180 bpm", tone: "danger", channel: { key: "hrHistory", min: 60, max: 180 } },
  { label: "Speed", range: "0 to 14 km/h", tone: "primary", channel: { key: "speedHistory", max: 14 } },
];

export default function Trends() {
  return (
    <div className="flex flex-1 flex-col justify-around gap-6">
      {LINES.map((line) => (
        <div key={line.label}>
          <div className="mb-2 flex justify-between text-sm"><span>{line.label}</span><span className="readout text-xs text-muted-foreground">{line.range}</span></div>
          <WaveChart channel={line.channel} tone={line.tone} fill className="h-28" />
        </div>
      ))}
    </div>
  );
}