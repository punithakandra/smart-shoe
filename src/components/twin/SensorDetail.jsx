import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import WaveChart from "@/components/telemetry/WaveChart";
import { Button } from "@/components/ui/button";
import { useTelemetry } from "@/hooks/use-telemetry";
import { MODULES } from "@/lib/twin/sensors";
import SensorReadings from "./SensorReadings";

const FACTS = [["What it is", "what"], ["Why it is used", "why"], ["Where it is placed", "where"], ["Why this location", "reason"]];

export default function SensorDetail({ module, onSelect }) {
  const paused = useTelemetry((state) => state.paused);
  const step = (by) => onSelect(MODULES[(MODULES.indexOf(module) + by + MODULES.length) % MODULES.length].id);
  useEffect(() => {
    const close = (event) => event.key === "Escape" && onSelect(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onSelect]);

  return (
    <div role="dialog" aria-label={module.name} className="glass flex max-h-full !bg-card/95 !bg-none lg:!bg-card/80 flex-col overflow-hidden animate-in fade-in slide-in-from-left-4 duration-500">
      <header className="flex items-start justify-between gap-3 p-5 pb-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{module.name}</h2>
          <p className="mt-1 text-sm text-primary">{module.part}</p>
        </div>
        <Button size="icon" variant="ghost" className="-mr-2 -mt-1 shrink-0 rounded-full" aria-label="Close details" onClick={() => onSelect(null)}>
          <X />
        </Button>
      </header>
      <div className="min-h-0 overflow-y-auto px-5">
        <div className="rounded-xl bg-background/50 p-4">
          <p className="mb-3 text-xs text-muted-foreground">{paused ? "Simulated reading, paused" : "Simulated reading, live"}</p>
          <SensorReadings module={module} />
          <WaveChart channel={module.wave} className="mt-3 h-14" />
        </div>
        <dl className="space-y-4 py-5">
          {FACTS.map(([title, key]) => (
            <div key={key}>
              <dt className="text-sm font-medium">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-foreground/70">{module[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <footer className="flex justify-between border-t border-foreground/10 p-2">
        <Button variant="ghost" size="sm" onClick={() => step(-1)}><ChevronLeft /> Previous</Button>
        <Button variant="ghost" size="sm" onClick={() => step(1)}>Next <ChevronRight /></Button>
      </footer>
    </div>
  );
}