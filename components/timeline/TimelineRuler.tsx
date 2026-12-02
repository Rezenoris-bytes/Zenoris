"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

type Marker = { id: string; label: string; at: number };

/**
 * Fixed ruler at the bottom of the viewport (≥ md). Playhead = scroll progress; chapter markers come from
 * every `[data-chapter]` section in <main> and jump to it. It's navigation, not decoration.
 */
export function TimelineRuler() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const left = useTransform(scrollYProgress, (p) => `${p * 100}%`);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return setMarkers([]);
      const els = Array.from(document.querySelectorAll<HTMLElement>("main [data-chapter]"));
      setMarkers(
        els.map((el) => ({
          id: el.id,
          label: el.dataset.chapter ?? el.id,
          at: Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY - 80) / max)),
        })),
      );
    };
    measure();
    const t = window.setTimeout(measure, 600); // after fonts / reveals settle
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
    };
  }, [pathname]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    let current: string | null = null;
    for (const m of markers) if (p + 0.002 >= m.at) current = m.id;
    setActive(current);
  });

  if (markers.length === 0) return null;

  return (
    <nav
      aria-label="Timeline"
      className="fixed inset-x-0 bottom-0 z-40 hidden h-10 border-t border-line bg-paper md:block"
    >
      <div className="container-x relative h-full">
        <div className="relative h-full">
          {/* ticks */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-2 opacity-60"
            style={{
              backgroundImage: "linear-gradient(to right, var(--line-strong) 1px, transparent 1px)",
              backgroundSize: "2% 100%",
            }}
          />
          <ol className="h-full">
            {markers.map((m, i) => (
              <li key={m.id} className="absolute top-0 h-full" style={{ left: `${m.at * 100}%` }}>
                <a
                  href={`#${m.id}`}
                  aria-current={active === m.id ? "location" : undefined}
                  className={`t-meta flex h-full items-center gap-1.5 border-l pl-1.5 text-xs transition-colors ${
                    active === m.id ? "border-ink text-ink" : "border-line-strong text-ink-2 hover:text-ink"
                  }`}
                >
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hidden xl:inline">{m.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -top-1 bottom-0 w-[2px] bg-tally"
            style={{ left }}
          >
            <span className="absolute -left-[4px] -top-0.5 size-2.5 rotate-45 bg-tally" />
          </motion.span>
        </div>
      </div>
    </nav>
  );
}
