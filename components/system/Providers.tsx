"use client";

import { MotionConfig } from "framer-motion";
import { ModeProvider } from "./ModeTransition";
import { RevealObserver } from "./RevealObserver";

/** reducedMotion="user": Motion drops transform/layout animations when the OS asks for reduced motion. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.45 }}>
      <ModeProvider>{children}</ModeProvider>
      <RevealObserver />
    </MotionConfig>
  );
}
