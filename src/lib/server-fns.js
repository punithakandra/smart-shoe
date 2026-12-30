import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const HOURLY_LIMIT = 40;
const number = (min, max) => z.number().min(min).max(max);

const featureSchema = z.object({
  activity: z.enum(["Standing", "Walking", "Jogging", "Running"]),
  confidence: number(0, 1),
  cadence: number(0, 300),
  contactMs: number(0, 3000),
  variability: number(0, 100),
  impact: number(0, 20),
  flex: number(0, 90),
  innerShare: number(0, 100),
  heelShare: number(0, 100),
  speed: number(0, 40),
  heartRate: number(30, 230),
});

const list = { type: "array", items: { type: "string" } };
const REPORT_SCHEMA = {
  type: "object",
  properties: { headline: { type: "string" }, posture: list, performance: list, pressure: list, risk: list, fitness: list },
  required: ["headline", "posture", "performance", "pressure", "risk", "fitness"],
};

// Deliberately public: portfolio visitors have no account. Input is numeric and
// bounded, and an hourly cap limits how many reports can be generated.
export const writeGaitReport = createServerFn({ method: "POST" })
  .validator(featureSchema)
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;
    const since = new Date(Date.now() - 3600_000).toISOString();
    const recent = await service.entities.AnalysisRun.count({ created_date: { $gte: since } });
    if (recent >= HOURLY_LIMIT) return { limited: true };
    const run = await service.entities.AnalysisRun.create({ cadence: data.cadence, speed: data.speed });

    const report = await service.integrations.Core.InvokeLLM({
      prompt: `You are the analysis module of a simulated smart-shoe digital twin. Interpret these gait features, extracted from a six-second simulated window of one right shoe:
${JSON.stringify(data)}

Units: cadence steps/min, contactMs ground contact per step, variability % stride timing, impact peak g at the shoe, flex max forefoot bend in degrees, innerShare % of load on the inner edge, heelShare % of load on the heel, speed km/h, heartRate bpm.
Reference bands used by the simulation: innerShare 44-60, heelShare 18-33 while moving and 18-38 while standing, impact under 6.8 g, variability under 4 %.

Write a concise report in plain English:
- headline: one sentence with the most important finding, max 18 words.
- posture: 2 walking or standing posture recommendations.
- performance: 2 observations about pace, cadence or efficiency. If standing, say what movement data is needed.
- pressure: 2 observations about uneven pressure.
- risk: 1-2 load patterns worth watching. Describe them as movement indicators, never as injuries, conditions or predictions.
- fitness: 2 specific suggestions suited to this activity.
Each item is one sentence, max 28 words, and quotes a number from the data where relevant. Use plain terms such as "inner edge share", never the field names. Never diagnose, never name a medical condition, and never claim the readings came from a real person. One shoe cannot measure left-right symmetry, so do not mention it.`,
      response_json_schema: REPORT_SCHEMA,
    });
    await service.entities.AnalysisRun.update(run.id, { headline: report.headline });
    return { report };
  });