import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Pathways from "@/components/home/Pathways";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Shoe: smart shoe digital twin" },
      { name: "description", content: "Take apart a sensor-equipped running shoe in 3D, watch live simulated telemetry and read AI gait analysis." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="pb-24 md:pb-0">
      <Hero />
      <Pathways />
    </main>
  );
}