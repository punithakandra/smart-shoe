import { useTelemetry } from "@/hooks/use-telemetry";
import { cn } from "@/lib/utils";

const TONES = { primary: "text-primary", white: "text-foreground", warning: "text-warning", danger: "text-destructive", success: "text-success" };

export default function WaveChart({ channel, tone = "primary", fill = false, className }) {
  const values = useTelemetry((state) => state[`${channel.key}Wave`]);
  const { min = 0, max } = channel;
  const points = values
    .map((value, i) => {
      const y = 38 - ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 36;
      return `${((i / Math.max(1, values.length - 1)) * 200).toFixed(1)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true" className={cn("w-full overflow-visible", TONES[tone], className)}>
      {fill && <polygon points={`0,40 ${points} 200,40`} fill="currentColor" opacity="0.12" />}
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}