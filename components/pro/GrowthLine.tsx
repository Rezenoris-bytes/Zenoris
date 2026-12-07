"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** The timeline's spine: a hairline with an orange fill that grows as the list scrolls past the middle of the screen. */
export function GrowthLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div className="relative">
      <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-line-strong lg:left-[calc(25%-12px)]" />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-0 top-2 w-[2px] -translate-x-[0.5px] origin-top bg-tally lg:left-[calc(25%-12px)]"
        style={{ scaleY }}
      />
      <ol ref={ref} className="relative">
        {children}
      </ol>
    </div>
  );
}
