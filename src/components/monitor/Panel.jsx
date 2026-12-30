import { cn } from "@/lib/utils";

export default function Panel({ title, note, className, children }) {
  return (
    <section className={cn("glass flex min-w-0 flex-col p-5 sm:p-6", className)}>
      <header className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-base font-medium">{title}</h2>
        {note && <span className="readout shrink-0 text-xs text-muted-foreground">{note}</span>}
      </header>
      {children}
    </section>
  );
}