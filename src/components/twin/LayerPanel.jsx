import { Switch } from "@/components/ui/switch";
import { LAYERS } from "@/lib/twin/layers";

export default function LayerPanel({ hidden, onChange }) {
  const toggle = (id) => onChange(hidden.includes(id) ? hidden.filter((item) => item !== id) : [...hidden, id]);
  return (
    <section aria-label="Shoe layers">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Layers</h2>
        <button
          type="button"
          onClick={() => onChange(hidden.length ? [] : LAYERS.map((layer) => layer.id))}
          className="rounded px-1 py-1 text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {hidden.length ? "Show all" : "Hide all"}
        </button>
      </div>
      <ul className="mt-1">
        {LAYERS.map(({ id, label }) => (
          <li key={id}>
            <label className="flex min-h-9 cursor-pointer items-center justify-between text-sm text-foreground/80 hover:text-foreground">
              {label}
              <Switch checked={!hidden.includes(id)} onCheckedChange={() => toggle(id)} aria-label={`Show ${label}`} />
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}