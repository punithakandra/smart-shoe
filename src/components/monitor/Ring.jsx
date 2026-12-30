import { useTelemetry } from "@/hooks/use-telemetry";

const TONES = { danger: "stroke-destructive", warning: "stroke-warning", success: "stroke-success" };

export default function Ring({ label, read, share, unit, tone, note }) {
  const value = useTelemetry(read);
  const amount = useTelemetry((state) => Math.round(Math.min(1, Math.max(0, share(state))) * 1000) / 1000);
  return (
    <div className="flex items-center gap-5">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" strokeWidth="5" className="stroke-foreground/10" />
          <circle cx="50" cy="50" r="44" fill="none" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - amount} className={`${TONES[tone]} transition-[stroke-dashoffset] duration-500`} />
        </svg>
        <p className="readout absolute inset-0 grid place-items-center text-xl font-medium">{value}</p>
      </div>
      <div>
        <p className="font-medium">{label} <span className="text-sm font-normal text-muted-foreground">{unit}</span></p>
        <p className="mt-1 text-sm leading-snug text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}