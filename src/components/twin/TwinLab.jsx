import { useCallback, useMemo, useRef, useState } from "react";
import SessionControls from "@/components/telemetry/SessionControls";
import { useMediaQuery } from "@/hooks/use-media-query";
import { VIEW_MODES } from "@/lib/twin/layers";
import { moduleById } from "@/lib/twin/sensors";
import FlowLegend from "./FlowLegend";
import LayerPanel from "./LayerPanel";
import SensorDetail from "./SensorDetail";
import SensorList from "./SensorList";
import StageTools from "./StageTools";
import TwinCanvas from "./TwinCanvas";
import ViewSwitcher from "./ViewSwitcher";

// Space covered by panels, so the shoe stays centred in what is left. `open` includes the detail popup.
const INSETS = {
  wide: { closed: { right: 310, bottom: 110, top: 70 }, open: { left: 430, right: 310, bottom: 110, top: 70 } },
  narrow: { closed: { bottom: 80, top: 70 }, open: { bottom: 250, top: 70 } },
};

export default function TwinLab() {
  const controls = useRef(null);
  const wide = useMediaQuery("(min-width: 1024px)");
  const [mode, setMode] = useState("xray");
  const [hidden, setHidden] = useState([]);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [options, setOptions] = useState({ flow: true, motion: false, autoRotate: false });
  const activeId = hovered ?? selected;
  const inset = INSETS[wide ? "wide" : "narrow"][selected ? "open" : "closed"];
  const state = useMemo(() => ({ mode, hidden, activeId, ...options, inset }), [mode, hidden, activeId, options, inset]);
  const select = useCallback((id) => {
    setHovered(null);
    setSelected(id);
  }, []);
  const toggle = (key) => setOptions((current) => ({ ...current, [key]: !current[key] }));

  return (
    <main className="relative pb-24 lg:h-[100svh] lg:overflow-hidden lg:pb-0">
      <h1 className="sr-only">Twin lab</h1>
      <div className="relative h-[66svh] lg:absolute lg:inset-0 lg:h-auto">
        <TwinCanvas controlRef={controls} state={state} interactive onHover={setHovered} onSelect={select} className="h-full" />
        <div className="absolute left-3 top-20 z-20 lg:left-6 lg:top-24">
          <StageTools state={options} onToggle={toggle} controls={controls} />
        </div>
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-col items-center gap-3 lg:bottom-6 lg:left-6 lg:right-[340px] [&>*]:pointer-events-auto">
          {options.flow && <FlowLegend />}
          <p className="hidden text-center text-sm text-muted-foreground lg:block">{VIEW_MODES.find((view) => view.id === mode).hint}</p>
          <ViewSwitcher mode={mode} onChange={setMode} />
        </div>
      </div>
      {selected && (
        <div className="pointer-events-none fixed inset-x-3 bottom-[5.25rem] top-[38svh] z-30 flex flex-col justify-end lg:absolute lg:inset-x-auto lg:bottom-36 lg:left-24 lg:top-24 lg:w-[340px] lg:justify-start [&>*]:pointer-events-auto">
          <SensorDetail module={moduleById(selected)} onSelect={select} />
        </div>
      )}
      <aside className="glass relative z-20 m-3 space-y-5 p-5 lg:absolute lg:bottom-6 lg:right-6 lg:top-24 lg:m-0 lg:w-[290px] lg:overflow-y-auto lg:[scrollbar-color:hsl(var(--border))_transparent] lg:[scrollbar-width:thin]">
        <SessionControls compact />
        <LayerPanel hidden={hidden} onChange={setHidden} />
        <SensorList activeId={activeId} onHover={setHovered} onSelect={select} />
      </aside>
    </main>
  );
}