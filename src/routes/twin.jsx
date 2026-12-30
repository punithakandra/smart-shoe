import { lazy, Suspense } from "react";
import { ClientOnly, createFileRoute } from "@tanstack/react-router";

const TwinLab = lazy(() => import("@/components/twin/TwinLab"));
const waiting = <div className="grid h-[100svh] place-items-center text-sm text-muted-foreground">Preparing the twin lab</div>;

export const Route = createFileRoute("/twin")({
  head: () => ({
    meta: [
      { title: "Twin lab: Smart Shoe" },
      { name: "description", content: "Rotate, x-ray and explode the Smart Shoe smart shoe in 3D, and inspect all nine embedded sensors." },
    ],
  }),
  component: TwinPage,
});

function TwinPage() {
  return (
    <ClientOnly fallback={waiting}>
      <Suspense fallback={waiting}>
        <TwinLab />
      </Suspense>
    </ClientOnly>
  );
}