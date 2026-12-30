import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { useTelemetry } from "@/hooks/use-telemetry";
import Panel from "./Panel";

const RouteMap = lazy(() => import("./RouteMap"));

export default function RoutePanel({ className }) {
  const position = useTelemetry((state) => `${state.lat.toFixed(5)}, ${state.lon.toFixed(5)}`);
  return (
    <Panel title="GPS route" note={position} className={className}>
      <div className="grid min-h-[300px] flex-1 overflow-hidden rounded-xl bg-background">
        <ClientOnly>
          <Suspense>
            <RouteMap />
          </Suspense>
        </ClientOnly>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Simulated 1.24 km loop, placed in Cubbon Park, Bengaluru</p>
    </Panel>
  );
}