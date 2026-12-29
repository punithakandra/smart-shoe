const SECTIONS = [["posture", "Posture"], ["performance", "Performance"], ["pressure", "Pressure"], ["risk", "Load patterns to watch"], ["fitness", "Fitness suggestions"]];

export default function ReportBody({ report, data }) {
  return (
    <div className="mt-8 border-t border-foreground/10 pt-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
      <p className="max-w-4xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">{report.headline}</p>
      <p className="readout mt-3 text-xs text-muted-foreground">Based on simulated {data.activity.toLowerCase()} at {data.speed} km/h, {Math.round(data.cadence)} spm</p>
      <div className="mt-8 gap-10 sm:columns-2 lg:columns-3">
        {SECTIONS.map(([key, title]) => (
          <section key={key} className="mb-8 break-inside-avoid">
            <h3 className="font-medium text-primary">{title}</h3>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-foreground/80">
              {report[key].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
