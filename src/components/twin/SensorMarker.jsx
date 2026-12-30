import { cn } from "@/lib/utils";

export default function SensorMarker({ module, activeId, onHover, onSelect }) {
  const active = activeId === module.id;
  return (
    <div data-module={module.id} className={cn("absolute left-0 top-0", active && "z-10")}>
      <button
        type="button"
        aria-label={`Inspect ${module.name}`}
        onPointerEnter={(event) => event.pointerType !== "touch" && onHover(module.id)}
        onPointerLeave={() => onHover(null)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && onHover(module.id)}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(module.id)}
        className={cn(
          "group pointer-events-auto absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-opacity duration-300 focus-visible:outline-none",
          activeId && !active && "opacity-25",
        )}
      >
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full border-2 border-primary bg-background/70 transition-all duration-300 group-hover:scale-150 group-focus-visible:scale-150",
            active && "scale-150 bg-primary shadow-[0_0_16px_hsl(var(--primary))]",
          )}
        />
      </button>
      <span
        className={cn(
          "glass pointer-events-none absolute bottom-5 left-0 -translate-x-1/2 whitespace-nowrap !rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300",
          active ? "opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {module.name}
      </span>
    </div>
  );
}