import { useState } from "react";
import { cn } from "@/lib/utils";
import { STAGES } from "./content";

export default function Architecture() {
  const [active, setActive] = useState(0);
  return (
    <div className="glass p-5 sm:p-8">
      <ol className="grid gap-3 lg:grid-cols-5">
        {STAGES.map((stage, i) => (
          <li key={stage.title} className="relative">
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "flex h-full w-full flex-col items-start rounded-xl border p-4 text-left transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active === i ? "border-primary/60 bg-primary/10" : "border-foreground/10 bg-background/40 hover:border-foreground/30",
              )}
            >
              <span className="font-display text-lg font-medium">{stage.title}</span>
              <span className="mt-3 block space-y-1 text-sm text-muted-foreground">
                {stage.items.map((item) => <span key={item} className="block">{item}</span>)}
              </span>
            </button>
            {i < STAGES.length - 1 && (
              <span aria-hidden="true" className="absolute left-1/2 top-full z-10 h-3 w-0.5 bg-primary motion-safe:animate-pulse lg:left-full lg:top-1/2 lg:h-0.5 lg:w-3" />
            )}
          </li>
        ))}
      </ol>
      <p key={active} aria-live="polite" className="mt-6 max-w-2xl leading-relaxed text-foreground/80 animate-in fade-in duration-500 lg:min-h-14">{STAGES[active].detail}</p>
    </div>
  );
}