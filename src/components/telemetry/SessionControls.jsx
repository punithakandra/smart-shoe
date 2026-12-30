import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTelemetry } from "@/hooks/use-telemetry";
import { telemetry } from "@/lib/telemetry/simulator";
import { ACTIVITIES, PROFILES } from "@/lib/telemetry/zones";
import { cn } from "@/lib/utils";

export default function SessionControls({ compact = false }) {
  const activity = useTelemetry((state) => state.activity);
  const profile = useTelemetry((state) => state.profile);
  const paused = useTelemetry((state) => state.paused);
  return (
    <div className={cn("flex flex-wrap items-center gap-2", !compact && "sm:gap-3")}>
      <div role="group" aria-label="Simulated activity" className={cn("flex rounded-full bg-secondary/50 p-1", compact && "w-full")}>
        {ACTIVITIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activity === id}
            onClick={() => telemetry.configure({ activity: id })}
            className={cn(
              "min-h-9 flex-1 rounded-full text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              compact ? "px-2" : "px-4",
              activity === id ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <Select value={profile} onValueChange={(value) => telemetry.configure({ profile: value })}>
        <SelectTrigger aria-label="Simulated gait pattern" className={cn("h-11 rounded-full border-0 bg-secondary/50 px-4", compact ? "min-w-0 flex-1" : "w-48")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PROFILES.map(({ id, label }) => (
            <SelectItem key={id} value={id}>{label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button size="icon" variant="ghost" className="h-11 w-11 rounded-full" aria-label={paused ? "Resume simulation" : "Pause simulation"} onClick={() => telemetry.configure({ paused: !paused })}>
        {paused ? <Play /> : <Pause />}
      </Button>
      {!compact && (
        <Button size="icon" variant="ghost" className="h-11 w-11 rounded-full" aria-label="Restart session" onClick={telemetry.reset}>
          <RotateCcw />
        </Button>
      )}
    </div>
  );
}