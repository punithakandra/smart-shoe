import { useTelemetry } from "@/hooks/use-telemetry";
import { ZONES } from "@/lib/telemetry/zones";

// Right foot seen from above, toes up. One unit of shoe length is about 100 drawing units.
const SOLE = "M50 8 C34 8 22 26 18 48 C13 74 21 92 27 116 C31 134 30 150 31 168 C32 188 42 194 51 194 C62 194 70 186 70 168 C70 148 76 132 80 112 C85 86 86 60 78 38 C72 20 62 8 50 8 Z";
const at = (zone) => [50 + zone.z * 116, 104 - zone.x * 106];
const heat = (value) => {
  const t = Math.min(1, value / 380);
  return t < 0.5 ? `hsl(${202 - t * 30} 100% ${52 + t * 10}%)` : `hsl(${48 - (t - 0.5) * 84} 98% 60%)`;
};

export default function FootMap() {
  const pressure = useTelemetry((state) => state.pressure);
  const total = pressure.reduce((a, b) => a + b, 0);
  const grounded = total > 60;
  const centre = [0, 1].map((axis) => pressure.reduce((sum, value, i) => sum + at(ZONES[i])[axis] * value, 0) / (total || 1));
  const peak = pressure.indexOf(Math.max(...pressure));
  return (
    <figure className="flex flex-1 flex-col">
      <svg viewBox="0 0 100 202" role="img" aria-label="Foot pressure map" className="mx-auto min-h-0 w-full max-w-[190px] flex-1">
        <defs>
          <clipPath id="sole"><path d={SOLE} /></clipPath>
          <filter id="soften" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        <path d={SOLE} className="fill-secondary/60 stroke-foreground/25" strokeWidth="0.6" />
        <g clipPath="url(#sole)">
          {ZONES.map((zone, i) => (
            <circle key={zone.id} cx={at(zone)[0]} cy={at(zone)[1]} r={11 + pressure[i] / 40} fill={heat(pressure[i])} opacity={Math.min(0.95, pressure[i] / 170)} filter="url(#soften)" />
          ))}
        </g>
        {ZONES.map((zone, i) => (
          <text key={zone.id} x={at(zone)[0]} y={at(zone)[1] + 2} textAnchor="middle" strokeWidth="1.4" className="fill-foreground stroke-background/70 font-mono text-[6px] font-medium [paint-order:stroke]">
            {Math.round(pressure[i])}
          </text>
        ))}
        {grounded && <circle cx={centre[0]} cy={centre[1]} r="3" className="fill-none stroke-foreground" strokeWidth="1" />}
      </svg>
      <figcaption className="mt-4 min-h-[3.75rem] text-sm text-muted-foreground">
        {grounded ? `Highest load: ${ZONES[peak].label.toLowerCase()}. The ring marks the centre of pressure.` : "Foot in the air. Load returns at the next heel strike."}
      </figcaption>
    </figure>
  );
}