import { useTelemetry } from "@/hooks/use-telemetry";
import { MODULES } from "@/lib/twin/sensors";
import { cn } from "@/lib/utils";

function Reading({ module }) {
  const text = useTelemetry((state) => {
    const [, value, unit] = module.reads(state)[0];
    return `${value} ${unit}`;
  });
  return <span className="readout shrink-0 text-xs text-muted-foreground">{text}</span>;
}

export default function SensorList({ activeId, onHover, onSelect }) {
  return (
    <section aria-label="Hardware modules">
      <h2 className="text-sm font-medium">Hardware</h2>
      <ul className="mt-2 space-y-0.5">
        {MODULES.map((module) => (
          <li key={module.id}>
            <button
              type="button"
              onPointerEnter={(event) => event.pointerType !== "touch" && onHover(module.id)}
              onPointerLeave={() => onHover(null)}
              onClick={() => onSelect(module.id)}
              className={cn(
                "-mx-2 flex min-h-9 w-[calc(100%+1rem)] items-center justify-between gap-3 rounded-lg px-2 text-left text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeId === module.id ? "bg-primary/15 text-foreground" : "text-foreground/80 hover:text-foreground",
              )}
            >
              {module.name}
              <Reading module={module} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}