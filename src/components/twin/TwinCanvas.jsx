import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { Image } from "@/components/ui/image";
import { SHOE_POSTER } from "@/lib/assets";
import { MODULES } from "@/lib/twin/sensors";
import { cn } from "@/lib/utils";
import SensorMarker from "./SensorMarker";
import { TwinEngine } from "./scene/TwinEngine";

export default function TwinCanvas({ controlRef, state, interactive = false, onHover, onSelect, className }) {
  const host = useRef(null);
  const engine = useRef(null);
  const latest = useRef({});
  latest.current = { state, onHover, onSelect };
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let instance;
    try {
      instance = new TwinEngine(host.current, {
        state: latest.current.state,
        interactive,
        onHover: (id) => latest.current.onHover?.(id),
        onSelect: (id) => latest.current.onSelect?.(id),
        onProgress: setProgress,
        onReady: () => setStatus("ready"),
      });
    } catch (error) {
      console.warn("3D view unavailable", error);
      setStatus("unsupported"); // No WebGL on this device; the still image stays in place.
      return undefined;
    }
    engine.current = instance;
    host.current.querySelectorAll("[data-module]").forEach((element) => instance.labels.set(element.dataset.module, element));
    return () => instance.dispose();
  }, [interactive]);

  useEffect(() => engine.current?.setState(state), [state]);
  useImperativeHandle(controlRef, () => ({ zoom: (factor) => engine.current?.zoom(factor), home: () => engine.current?.fly() }), []);

  return (
    <div ref={host} className={cn("relative overflow-hidden", className)} data-twin-status={status}>
      <div className={cn("pointer-events-none absolute inset-0 z-10 bg-background transition-opacity duration-1000", status === "ready" && "opacity-0")}>
        <Image src={SHOE_POSTER} alt="Smart Shoe smart running shoe" className="h-full w-full" fittingType="fill" />
        <p className="readout absolute inset-x-0 top-24 text-center text-xs text-foreground/70">
          {status === "unsupported" ? "Interactive 3D is not available on this device" : `Loading 3D model ${Math.round(progress * 100)}%`}
        </p>
      </div>
      {interactive && (
        <div className={cn("pointer-events-none absolute inset-0 z-10 transition-opacity duration-500", status !== "ready" && "invisible opacity-0")}>
          {MODULES.map((module) => (
            <SensorMarker key={module.id} module={module} activeId={state.activeId} onHover={onHover} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}