const ROWS = [
  ["Cadence", "Time between load onsets", (f) => `${f.cadence.toFixed(0)} spm`],
  ["Ground contact", "Time above 8% of peak load", (f) => `${f.contactMs.toFixed(0)} ms`],
  ["Landing impact", "Mean of the highest vertical peaks", (f) => `${f.impact.toFixed(1)} g`],
  ["Forefoot bend", "Maximum flex angle", (f) => `${f.flex.toFixed(0)}°`],
  ["Inner load share", "Inner zones against outer zones", (f) => `${f.innerShare.toFixed(0)}%`],
  ["Heel load share", "Heel zones against all zones", (f) => `${f.heelShare.toFixed(0)}%`],
];

export default function FeatureTable({ features }) {
  return (
    <section>
      <h2 className="text-lg font-medium">Features extracted</h2>
      <p className="mt-1 text-sm text-muted-foreground">Computed from raw samples. The classifier never sees which activity you picked.</p>
      <dl className="mt-5">
        {ROWS.map(([label, method, read]) => (
          <div key={label} className="flex items-center justify-between gap-4 border-t border-foreground/10 py-3">
            <dt>
              <span className="text-sm">{label}</span>
              <span className="block text-xs text-muted-foreground">{method}</span>
            </dt>
            <dd className="readout shrink-0 text-base">{read(features)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
