import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { writeGaitReport } from "@/lib/server-fns";
import { mostLikely } from "@/lib/telemetry/analyze";
import { telemetry } from "@/lib/telemetry/simulator";
import ReportBody from "./ReportBody";

const SENT = ["cadence", "contactMs", "variability", "impact", "flex", "innerShare", "heelShare", "speed", "heartRate"];
const round = (value) => Math.round(value * 10) / 10;

export default function AiReport() {
  const write = useServerFn(writeGaitReport);
  const report = useMutation({
    mutationFn: async () => {
      const { features } = telemetry.get();
      const best = mostLikely(features);
      const data = { activity: best.label, confidence: round(best.p), ...Object.fromEntries(SENT.map((key) => [key, round(features[key])])) };
      return { ...(await write({ data })), data };
    },
  });
  const problem = report.data?.limited
    ? "The hourly report limit has been reached. The live findings above still work."
    : report.isError && "The report could not be written. Please try again.";
  return (
    <section className="glass p-6 sm:p-10" aria-live="polite">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">AI session report</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">A language model reads the features above and writes recommendations for this moment in the simulation.</p>
        </div>
        <Button size="lg" className="shrink-0 rounded-full px-6" disabled={report.isPending} onClick={() => report.mutate()}>
          {report.isPending ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {report.isPending ? "Reading the signals" : report.data?.report ? "Write a new report" : "Write my report"}
        </Button>
      </div>
      {problem && <p role="alert" className="mt-6 text-sm text-warning">{problem}</p>}
      {report.data?.report && <ReportBody report={report.data.report} data={report.data.data} />}
    </section>
  );
}
