import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroStage from "./HeroStage";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <HeroStage />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="pointer-events-none relative mx-auto grid w-full max-w-[1440px] gap-6 px-5 pb-28 sm:px-8 md:pb-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:pb-14">
        <h1 className="text-[clamp(2.4rem,5.6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
          A running shoe you can take apart and read.
        </h1>
        <div className="max-w-md lg:justify-self-end">
          <p className="text-base leading-relaxed text-foreground/75">
            Smart Shoe is an engineering digital twin: nine embedded sensors, one processor and a live analysis pipeline, all open to inspection.
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link to="/twin">
                Open the twin lab <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass !rounded-full px-6 hover:bg-secondary">
              <Link to="/analysis">See the analysis</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}