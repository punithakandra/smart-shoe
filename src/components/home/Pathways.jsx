import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const PATHS = [
  {
    to: "/twin",
    title: "Inspect the hardware",
    text: "Peel back the upper, footbed, sensor film and carbon plate. Select any module to learn why it sits exactly where it does.",
    facts: ["5 viewing modes", "7 removable layers", "9 sensors"],
  },
  {
    to: "/monitor",
    title: "Watch it move",
    text: "Switch between standing, walking and running. One gait model drives every reading, so speed, pressure and heart rate always agree.",
    facts: ["8 pressure zones", "10 updates a second", "Live route"],
  },
  {
    to: "/analysis",
    title: "Question the data",
    text: "Follow raw signals into features, features into findings, then ask the AI for a written report based on the current session.",
    facts: ["Activity classifier", "Load balance", "AI report"],
  },
];

export default function Pathways() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">From the foam up to the insight, in three stops</h2>
      <div className="mt-12 border-t">
        {PATHS.map((path) => (
          <Link
            key={path.to}
            to={path.to}
            className="group grid gap-4 border-b py-8 transition-colors duration-500 hover:bg-primary/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:grid-cols-[1.1fr_1.4fr_auto_auto] lg:items-center lg:gap-10 lg:px-4"
          >
            <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">{path.title}</h3>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{path.text}</p>
            <ul className="readout flex flex-wrap gap-x-5 gap-y-1 text-xs text-foreground/70 lg:w-40 lg:flex-col">
              {path.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <ArrowUpRight className="hidden h-6 w-6 text-muted-foreground transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary lg:block" />
          </Link>
        ))}
      </div>
    </section>
  );
}