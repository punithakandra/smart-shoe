import { useTelemetry } from "@/hooks/use-telemetry";

export default function SensorReadings({ module }) {
  const state = useTelemetry((snapshot) => snapshot);
  return (
    <dl className="grid grid-cols-3 gap-3">
      {module.reads(state).map(([label, value, unit]) => (
        <div key={label} className="flex min-w-0 flex-col-reverse justify-end">
          <dt className="mt-1 text-xs text-muted-foreground">{label}</dt>
          <dd className="readout text-base font-medium leading-tight">
            {value} <span className="text-xs text-muted-foreground">{unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}