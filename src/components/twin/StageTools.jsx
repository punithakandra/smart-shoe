import { Footprints, Minus, Plus, RotateCw, Undo2, Zap } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

function Tool({ icon: Icon, label, pressed, onClick }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          aria-pressed={pressed}
          onClick={onClick}
          className={cn(
            "grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            pressed ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

export default function StageTools({ state, onToggle, controls }) {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="glass flex flex-col gap-0.5 !rounded-full p-1">
        <Tool icon={Zap} label="Energy and data flow" pressed={state.flow} onClick={() => onToggle("flow")} />
        <Tool icon={Footprints} label="Move with the live stride" pressed={state.motion} onClick={() => onToggle("motion")} />
        <Tool icon={RotateCw} label="Turntable rotation" pressed={state.autoRotate} onClick={() => onToggle("autoRotate")} />
        <Tool icon={Plus} label="Zoom in" onClick={() => controls.current?.zoom(0.8)} />
        <Tool icon={Minus} label="Zoom out" onClick={() => controls.current?.zoom(1.25)} />
        <Tool icon={Undo2} label="Reset camera" onClick={() => controls.current?.home()} />
      </div>
    </TooltipProvider>
  );
}