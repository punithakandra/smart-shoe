import { useSyncExternalStore } from "react";
import { telemetry } from "@/lib/telemetry/simulator";

// The selector must return a primitive or a reference that only changes with the data.
export function useTelemetry(selector) {
  return useSyncExternalStore(
    telemetry.subscribe,
    () => selector(telemetry.get()),
    () => selector(telemetry.getInitial()),
  );
}