import { createFileRoute } from "@tanstack/react-router";
import FootMap from "@/components/monitor/FootMap";
import GaitCycle from "@/components/monitor/GaitCycle";
import Panel from "@/components/monitor/Panel";
import RoutePanel from "@/components/monitor/RoutePanel";
import SessionStrip from "@/components/monitor/SessionStrip";
import SignalStack from "@/components/monitor/SignalStack";
import Trends from "@/components/monitor/Trends";
import Vitals from "@/components/monitor/Vitals";
import SessionControls from "@/components/telemetry/SessionControls";

export const Route = createFileRoute("/monitor")({
  head: () => ({
    meta: [
      { title: "Live monitor: Smart Shoe" },
      { name: "description", content: "Live simulated telemetry from the Smart Shoe smart shoe: pressure, gait, heart rate, temperature, battery and route." },
    ],
  }),
  component: MonitorPage,
});

function MonitorPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-28 pt-28 sm:px-8 md:pb-16">
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Live monitor</h1>
        <SessionControls />
      </div>
      <SessionStrip />
      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <Panel title="Foot pressure" note="kPa" className="lg:col-span-3"><FootMap /></Panel>
        <Panel title="Raw signals" note="last 4 s" className="lg:col-span-5"><SignalStack /></Panel>
        <Panel title="Runner and device" className="lg:col-span-4"><Vitals /></Panel>
        <RoutePanel className="lg:col-span-5" />
        <Panel title="Posture and gait" className="lg:col-span-4"><GaitCycle /></Panel>
        <Panel title="Trends" note="last 90 s" className="lg:col-span-3"><Trends /></Panel>
      </div>
    </main>
  );
}