import { createFileRoute } from "@tanstack/react-router";
import AiReport from "@/components/analysis/AiReport";
import Classifier from "@/components/analysis/Classifier";
import FeatureTable from "@/components/analysis/FeatureTable";
import FindingRow from "@/components/analysis/FindingRow";
import SessionControls from "@/components/telemetry/SessionControls";
import { useTelemetry } from "@/hooks/use-telemetry";
import { findings } from "@/lib/telemetry/analyze";

export const Route = createFileRoute("/analysis")({
  head: () => ({
    meta: [
      { title: "AI analysis: Smart Shoe" },
      { name: "description", content: "Activity classification, pressure balance and AI-written gait recommendations from simulated smart shoe signals." },
    ],
  }),
  component: AnalysisPage,
});

function AnalysisPage() {
  const features = useTelemetry((state) => state.features);
  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-28 pt-28 sm:px-8 md:pb-20">
      <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">From signal to insight</h1>
        <SessionControls />
      </div>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Classifier features={features} />
        <FeatureTable features={features} />
      </div>
      <section className="my-16">
        <h2 className="text-2xl font-semibold tracking-tight">Live findings</h2>
        <p className="mb-6 mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">Switch the gait pattern to “Inward roll” or “Heavy heel strike” and watch these respond. The green band is the simulation's reference range.</p>
        <ul>{findings(features).map((finding) => <FindingRow key={finding.id} finding={finding} />)}</ul>
      </section>
      <AiReport />
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        All data is simulated. Findings describe movement patterns in the model. They are not a medical diagnosis, an injury prediction or a substitute for professional advice.
      </p>
    </main>
  );
}