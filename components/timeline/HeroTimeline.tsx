"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { modes, type Mode } from "@/content/site";
import { useMode } from "@/components/system/ModeTransition";
import { timecode } from "./timecode";

export type Clip = { label: string; href: string; start: number; length: number };

const REST = 0.62; // where the playhead parks
const ORDER: Mode[] = ["pro", "personal"];

/**
 * The hero's two-track timeline. The active track's clips are real links; the other track is one button
 * that "solos" it (switches mode). The playhead sweeps in once, then scrubs with a mouse pointer.
 */
export function HeroTimeline({ active, tracks }: { active: Mode; tracks: Record<Mode, Clip[]> }) {
  const { go } = useMode();
  const reduce = useReducedMotion();
  const areaRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const pos = useMotionValue(REST);
  const left = useTransform(pos, (p) => `${p * 100}%`);
  const total = 24 * 60 * 2; // a 2-minute "edit"

  useMotionValueEvent(pos, "change", (p) => {
    if (tcRef.current) tcRef.current.textContent = timecode(p * total);
  });

  useEffect(() => {
    if (reduce) return;
    pos.set(0);
    const c = animate(pos, REST, { duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [pos, reduce]);

  const scrub = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !areaRef.current) return;
    const r = areaRef.current.getBoundingClientRect();
    pos.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  const park = () => {
    if (!reduce) animate(pos, REST, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
  };

  return (
    <div className="mt-12 md:mt-16" role="group" aria-label="Timeline: the two tracks of this site">
      <div className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
        <div className="grid min-w-[620px] grid-cols-[88px_1fr] border border-line bg-surface md:grid-cols-[128px_1fr]">
          {/* track headers */}
          <div className="grid grid-rows-[32px_56px_56px] border-r border-line md:grid-rows-[32px_64px_64px]">
            <div className="t-meta flex items-center border-b border-line px-3 text-xs">
              <span ref={tcRef} className="tabular-nums">
                {timecode(REST * total)}
              </span>
            </div>
            {ORDER.map((m, i) => (
              <div key={m} className={`flex flex-col justify-center px-3 ${i === 0 ? "border-b border-line" : ""}`}>
                <span className={`t-meta ${m === active ? "text-ink" : "text-ink-2"}`}>
                  {modes[m].track}
                  {m === active && <span className="ml-1.5 inline-block size-1.5 rounded-full bg-tally align-middle" />}
                </span>
                <span className="text-[13px] leading-tight text-ink-2">{modes[m].label}</span>
              </div>
            ))}
          </div>

          {/* lanes + playhead */}
          <div
            ref={areaRef}
            onPointerMove={scrub}
            onPointerLeave={park}
            className="relative grid grid-rows-[32px_56px_56px] md:grid-rows-[32px_64px_64px]"
          >
            <div
              aria-hidden
              className="relative border-b border-line"
              style={{
                backgroundImage: "linear-gradient(to right, var(--line-strong) 1px, transparent 1px)",
                backgroundSize: "5% 35%",
                backgroundRepeat: "repeat-x",
                backgroundPosition: "0 100%",
              }}
            >
              {[0, 0.25, 0.5, 0.75].map((t) => (
                <span key={t} className="t-meta absolute top-1.5 text-xs text-ink-2" style={{ left: `calc(${t * 100}% + 4px)` }}>
                  {timecode(t * total).slice(3, 8)}
                </span>
              ))}
            </div>

            {ORDER.map((m, row) => {
              const clips = tracks[m];
              return (
                <div key={m} className={`relative ${row === 0 ? "border-b border-line" : ""}`}>
                  {m === active ? (
                    <ul className="absolute inset-0">
                      {clips.map((c, i) => (
                        <li
                          key={c.label}
                          className="clip-in absolute inset-y-2"
                          style={{ left: `${c.start * 100}%`, width: `${c.length * 100}%`, animationDelay: `${350 + i * 50}ms` }}
                        >
                          <Link
                            href={c.href}
                            className="flex h-full items-center overflow-hidden rounded-[2px] bg-clip px-2.5 text-[12.5px] font-medium text-on-clip transition-[filter] duration-200 hover:brightness-125"
                          >
                            <span className="truncate">{c.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <button
                      type="button"
                      onClick={() => go(m)}
                      className="group absolute inset-0 cursor-pointer text-left"
                    >
                      {clips.map((c) => (
                        <span
                          key={c.label}
                          aria-hidden
                          className="absolute inset-y-2 flex items-center overflow-hidden rounded-[2px] border border-dashed border-line-strong bg-clip-ghost px-2.5 text-[12.5px] text-ink-2 transition-colors duration-200 group-hover:border-solid group-hover:text-ink"
                          style={{ left: `${c.start * 100}%`, width: `${c.length * 100}%` }}
                        >
                          <span className="truncate">{c.label}</span>
                        </span>
                      ))}
                      <span className="t-meta absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-ink px-2 py-1 text-xs text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        Solo {modes[m].track} <span aria-hidden>→</span>
                        <span className="sr-only">: switch to the {modes[m].label} side</span>
                      </span>
                    </button>
                  )}
                </div>
              );
            })}

            <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-tally" style={{ left }}>
              <span className="absolute -left-[5px] -top-1 size-3 rotate-45 bg-tally" />
            </motion.span>
          </div>
        </div>
      </div>
      <p className="t-meta mt-3 text-xs text-ink-2">
        {active === "pro"
          ? "V1 is the work. V2 is everything else — select it to switch."
          : "V2 is everything else. V1 is the work — select it to switch."}
      </p>
    </div>
  );
}
