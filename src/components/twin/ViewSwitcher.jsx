import { VIEW_MODES } from "@/lib/twin/layers";
import { cn } from "@/lib/utils";

export default function ViewSwitcher({ mode, onChange }) {
  return (
    <div role="group" aria-label="Viewing mode" className="glass flex max-w-full gap-1 overflow-x-auto !rounded-full p-1 [scrollbar-width:none]">
      {VIEW_MODES.map((view) => (
        <button
          key={view.id}
          type="button"
          aria-pressed={mode === view.id}
          onClick={() => onChange(view.id)}
          className={cn(
            "min-h-10 shrink-0 rounded-full px-4 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            mode === view.id ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}