import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { SHOE_POSTER } from "@/lib/assets";

const TwinCanvas = lazy(() => import("@/components/twin/TwinCanvas"));
const STATE = { mode: "exterior", autoRotate: true, inset: { bottom: 260, top: 40 } };
const poster = <Image src={SHOE_POSTER} alt="Smart Shoe smart running shoe in black, white and electric blue" className="h-full w-full" fittingType="fill" />;

export default function HeroStage() {
  return (
    <div className="absolute inset-0">
      <ClientOnly fallback={poster}>
        <Suspense fallback={poster}>
          <TwinCanvas state={STATE} className="h-full" />
        </Suspense>
      </ClientOnly>
    </div>
  );
}