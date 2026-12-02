"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { moreWork, projects } from "@/content/projects";
import { PipelineDiagram } from "./PipelineDiagram";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Project rows behave like clips; the sticky "programme monitor" shows the hovered/focused project's pipeline. */
export function WorkList() {
  const featured = projects.filter((p) => p.featured);
  const [active, setActive] = useState(0);
  const current = featured[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
      <ol className="border-t border-line lg:col-span-7">
        {featured.map((p, i) => {
          const on = i === active;
          return (
            <li key={p.slug} className="relative border-b border-line">
              <Link
                href={`/work/${p.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-3 py-6 md:grid-cols-[3rem_1fr_auto] md:py-7"
              >
                <span className="t-meta pt-1.5 text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="t-h3 block transition-colors duration-200 group-hover:text-brand">{p.title}</span>
                  <span className="mt-1.5 block max-w-[52ch] text-[15px] text-ink-2">{p.short}</span>
                  <span className="t-meta mt-3 block text-xs text-ink-2">{p.stack.slice(0, 4).join(" · ")}</span>
                </span>
                <span className="flex flex-col items-end gap-2 pt-1">
                  <span className="t-meta text-xs text-ink-2">{p.period}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-ink-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
              {/* the clip bar */}
              <motion.span
                aria-hidden
                className="absolute bottom-[-1px] left-0 h-[3px] w-full origin-left bg-brand"
                initial={false}
                animate={{ scaleX: on ? 1 : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </li>
          );
        })}
      </ol>

      {/* programme monitor */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-24 border border-line bg-surface">
          <div className="t-meta flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-ink-2">
            <span className="flex items-center gap-2">
              <span className="inline-block size-1.5 animate-pulse rounded-full bg-tally" /> Programme
            </span>
            <span className="tabular-nums">
              {String(active + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
            </span>
          </div>
          <div className="min-h-[380px] p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <p className="t-meta text-xs text-ink-2">{current.context}</p>
                <p className="mt-1 text-[17px] font-medium">{current.title}</p>
                <div className="mt-5">
                  <PipelineDiagram nodes={current.pipeline} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="t-meta border-t border-line px-4 py-2.5 text-xs text-ink-2">
            Architecture as described — screens to come
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <h3 className="t-meta mb-3 text-ink-2">Also cut</h3>
        <ul className="divide-y divide-line border-y border-line">
          {moreWork.map((w) => (
            <li key={w.title} className="grid gap-1 py-3 text-[15px] sm:grid-cols-[1fr_auto] sm:gap-6">
              <span>
                <span className="font-medium">{w.title}</span>
                <span className="text-ink-2"> — {w.note}</span>
              </span>
              <span className="t-meta text-xs text-ink-2 sm:pt-1">{w.context}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

