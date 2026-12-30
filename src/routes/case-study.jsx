import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Architecture from "@/components/case/Architecture";
import Contents from "@/components/case/Contents";
import Scope from "@/components/case/Scope";
import Section from "@/components/case/Section";
import { BENEFITS, FEATURES, METHOD, TECHNOLOGY } from "@/components/case/content";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/case-study")({
  head: () => ({
    meta: [
      { title: "Case study: Smart Shoe" },
      { name: "description", content: "How the Smart Shoe smart shoe digital twin works: architecture, methodology, technologies and benefits." },
    ],
  }),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-5 pb-28 pt-32 sm:px-8 lg:pt-40">
      <header className="mb-16 max-w-4xl">
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">What could a shoe tell you, and could you trust it?</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-foreground/75">
          Wearables often show a score without showing where it came from. This project connects the two: the exact position of each sensor, the signal it produces, the features taken from it and the advice that follows.
        </p>
      </header>
      <div className="grid gap-12 lg:grid-cols-[160px_1fr]">
        <Contents />
        <div className="min-w-0">
          <Section id="architecture" title="System architecture"><Architecture /></Section>
          <Section id="method" title="Working methodology">
            <ol className="space-y-8">
              {METHOD.map((step, i) => (
                <li key={step.title} className="grid gap-2 sm:grid-cols-[3rem_14rem_1fr]">
                  <span className="readout text-lg text-primary">{i + 1}</span>
                  <h3 className="text-lg font-medium leading-snug">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </Section>
          <Section id="technology" title="Technologies used">
            <dl>
              {TECHNOLOGY.map(([area, tools]) => (
                <div key={area} className="grid gap-1 border-b border-foreground/10 py-4 first:pt-0 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-medium">{area}</dt>
                  <dd className="text-muted-foreground">{tools}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section id="features" title="Key features">
            <ul className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
              {FEATURES.map((feature) => <li key={feature} className="border-b border-foreground/10 pb-5 text-lg leading-snug text-foreground/85">{feature}</li>)}
            </ul>
          </Section>
          <Section id="benefits" title="Project benefits">
            <div className="grid gap-10 sm:grid-cols-3">
              {BENEFITS.map(([title, text]) => (
                <div key={title}>
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section id="scope" title="What is real, and what is simulated"><Scope /></Section>
          <Button asChild size="lg" className="rounded-full px-6">
            <Link to="/twin">Explore the twin <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </main>
  );
}