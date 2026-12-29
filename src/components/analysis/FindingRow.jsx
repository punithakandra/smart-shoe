import { LEVEL_LABEL, LEVEL_TEXT } from "@/lib/telemetry/analyze";
import { cn } from "@/lib/utils";

export default function FindingRow({ finding }) {
  const { title, level, value, min, max, band, unit, text, advice } = finding;
  const place = (n) => Math.min(100, Math.max(0, ((n - min) / (max - min)) * 100));
  return (
    <li className="grid gap-4 border-t border-foreground/10 py-6 lg:grid-cols-[1fr_1.2fr_1.6fr] lg:items-center lg:gap-10">
      <div>
        <h3 className="text-lg font-medium">{title}</h3>
        <p className={cn("mt-1 text-sm transition-colors duration-500", LEVEL_TEXT[level])}>{LEVEL_LABEL[level]}</p>
      </div>
      <div>
        <p className="readout mb-2 text-sm">{value.toFixed(1)} <span className="text-muted-foreground">{unit}</span></p>
        <div className="relative h-2 rounded-full bg-foreground/10">
          <span className="absolute inset-y-0 rounded-full bg-success/40" style={{ left: `${place(band[0])}%`, right: `${100 - place(band[1])}%` }} />
          <span className={cn("absolute -top-1 h-4 w-1 -translate-x-1/2 rounded-full bg-current transition-[left] duration-700", LEVEL_TEXT[level])} style={{ left: `${place(value)}%` }} />
        </div>
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">{text} <span className="text-muted-foreground">{advice}</span></p>
    </li>
  );
}
