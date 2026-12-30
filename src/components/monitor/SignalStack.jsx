import WaveChart from "@/components/telemetry/WaveChart";
import { useTelemetry } from "@/hooks/use-telemetry";

const SIGNALS = [
  { label: "Mean pressure", tone: "primary", channel: { key: "force", max: 420 }, unit: "kPa", read: (s) => s.forceWave.at(-1).toFixed(0) },
  { label: "Vertical acceleration", tone: "white", channel: { key: "accel", max: 9 }, unit: "g", read: (s) => s.accel[1].toFixed(2) },
  { label: "Foot rotation", tone: "success", channel: { key: "gyro", min: -420, max: 420 }, unit: "°/s", read: (s) => s.gyro.toFixed(0) },
  { label: "Forefoot bend", tone: "warning", channel: { key: "flex", max: 48 }, unit: "°", read: (s) => s.flex.toFixed(0) },
];

function Signal({ label, tone, channel, unit, read }) {
  const value = useTelemetry(read);
  return (
    <div className="grid grid-cols-[7.5rem_1fr] items-center gap-4 border-t border-foreground/10 py-3 first:border-0 sm:grid-cols-[9rem_1fr]">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="readout mt-0.5 text-lg">{value} <span className="text-xs text-muted-foreground">{unit}</span></p>
      </div>
      <WaveChart channel={channel} tone={tone} fill={tone === "primary"} className="h-20" />
    </div>
  );
}

export default function SignalStack() {
  return <div className="flex flex-1 flex-col justify-between">{SIGNALS.map((signal) => <Signal key={signal.label} {...signal} />)}</div>;
}