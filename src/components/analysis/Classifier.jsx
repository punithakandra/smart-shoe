import { classify, mostLikely } from "@/lib/telemetry/analyze";

export default function Classifier({ features }) {
  const best = mostLikely(features);
  return (
    <section>
      <p className="text-sm text-muted-foreground">Classified from the last six seconds of signal</p>
      <p className="mt-2 font-display text-5xl font-semibold tracking-[-0.03em] [font-stretch:118%] sm:text-7xl">{best.label}</p>
      <ul className="mt-8 space-y-4">
        {classify(features).map(({ label, p }) => (
          <li key={label} className="grid grid-cols-[5rem_1fr_3rem] items-center gap-3 text-sm">
            <span className={label === best.label ? "text-foreground" : "text-muted-foreground"}>{label}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <span className="block h-full origin-left rounded-full bg-primary transition-transform duration-700" style={{ transform: `scaleX(${p.toFixed(4)})` }} />
            </span>
            <span className="readout text-right">{Math.round(p * 100)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
