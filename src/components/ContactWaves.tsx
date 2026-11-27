"use client";

import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

const ShapeWaves = dynamic(() => import("@/components/ui/ShapeWaves"), { ssr: false });

export default function ContactWaves() {
  const region = useRef<HTMLDivElement>(null);
  const seen = useInView(region, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const showMotion = seen && reducedMotion === false && !failed && "gpu" in navigator;

  return (
    <div className="mt-6 lg:mt-auto lg:pt-6" aria-hidden="true">
      <div
        ref={region}
        className="relative isolate h-36 overflow-hidden sm:h-40"
      >
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_96%)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(var(--accent-emerald)/0.55)_1.6px,transparent_2px)] bg-[size:9px_9px]" />
          {showMotion && (
            <ShapeWaves
              color="#b3c3a7"
              hoverColor="#f4f2e6"
              backgroundColor="#101010"
              speed={0.62}
              scale={0.72}
              cellSize={9}
              dotSize={0.65}
              fade={0.04}
              splashRadius={48}
              splashStrength={0.58}
              glow={0}
              intro={false}
              onError={() => setFailed(true)}
              className="!bg-transparent opacity-0 transition-opacity duration-500 data-[ready=true]:opacity-100"
            />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="grid h-28 w-48 place-items-center bg-[radial-gradient(ellipse,rgb(var(--bg-elevated))_46%,transparent_74%)] font-mono text-[3.5rem] font-bold leading-none tracking-[-0.07em] text-primary-50 sm:text-[4rem]">
            {"</>"}
          </span>
        </div>
      </div>
    </div>
  );
}
