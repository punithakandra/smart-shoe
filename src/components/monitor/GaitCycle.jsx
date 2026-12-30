import { useTelemetry } from "@/hooks/use-telemetry";

const Row = ({ label, value, unit }) => (
  <div className="flex items-baseline justify-between border-t border-foreground/10 py-2.5">
    <dt className="text-sm text-muted-foreground">{label}</dt>
    <dd className="readout text-sm">{value} <span className="text-muted-foreground">{unit}</span></dd>
  </div>
);

export default function GaitCycle() {
  const pitch = useTelemetry((state) => Math.round(state.pitch));
  const phase = useTelemetry((state) => state.phase);
  const label = useTelemetry((state) => state.phaseLabel);
  const stance = useTelemetry((state) => state.stance);
  const features = useTelemetry((state) => state.features);
  const roll = useTelemetry((state) => state.roll.toFixed(1));
  const pose = { transform: `translateY(${label === "Swing" ? -8 : 0}px) rotate(${-pitch}deg)`, transformOrigin: pitch < 0 ? "92px 58px" : "26px 58px", transition: "transform 120ms linear" };
  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 120 70" className="h-24 w-36 shrink-0" aria-hidden="true">
          <line x1="4" y1="60" x2="116" y2="60" className="stroke-foreground/25" />
          <g style={pose}>
            <path d="M22 54 C20 38 26 24 30 16 L46 14 C50 28 64 34 84 40 C96 43 100 48 100 54 Z" className="fill-secondary stroke-foreground/60" />
            <rect x="20" y="53" width="82" height="6" rx="3" className="fill-primary" />
          </g>
        </svg>
        <div>
          <p className="text-2xl font-medium tracking-tight">{label}</p>
          <p className="readout mt-1 text-sm text-muted-foreground">Pitch {pitch}°</p>
        </div>
      </div>
      <div>
        <div className="relative h-2.5 overflow-hidden rounded-full bg-foreground/10">
          <div className="absolute inset-y-0 left-0 bg-primary/35 transition-[width] duration-700" style={{ width: `${stance * 100}%` }} />
          <div className="absolute inset-y-0 w-1 rounded-full bg-foreground" style={{ left: `${phase * 98}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>On the ground</span><span>In the air</span></div>
      </div>
      <dl>
        <Row label="Measured cadence" value={features.cadence.toFixed(0)} unit="steps/min" />
        <Row label="Ground contact" value={features.contactMs.toFixed(0)} unit="ms" />
        <Row label="Inward roll" value={roll} unit="°" />
        <Row label="Stride variation" value={features.variability.toFixed(1)} unit="%" />
      </dl>
    </div>
  );
}