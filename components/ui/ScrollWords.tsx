"use client";

import { useRef } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

/**
 * Words brighten from ink-2 to ink as the paragraph crosses the reading line. One scroll value writes one
 * CSS variable (--p); each word's colour is a CSS color-mix of two tokens that both pass contrast.
 */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    ref.current?.style.setProperty("--p", String(p * words.length));
  });

  return (
    <p ref={ref} className={`scroll-words ${className}`} style={{ "--p": 0 } as React.CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
