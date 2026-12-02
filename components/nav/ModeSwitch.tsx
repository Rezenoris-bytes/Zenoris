"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { modes, type Mode } from "@/content/site";
import { useMode } from "@/components/system/ModeTransition";

/**
 * Two links (they work without JS); with JS they run the "cut" transition.
 * The sliding fill is a shared layoutId — the "solo" indicator moving between tracks.
 */
export function ModeSwitch({ id = "mode", compact = false }: { id?: string; compact?: boolean }) {
  const { mode, go, switching } = useMode();

  return (
    <nav aria-label="Experience" className="relative">
      <ul className="flex items-center rounded-full border border-line p-1">
        {(Object.keys(modes) as Mode[]).map((m) => {
          const active = m === mode;
          return (
            <li key={m} className="relative">
              {active && (
                <motion.span
                  layoutId={`${id}-fill`}
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <Link
                href={modes[m].href}
                aria-current={active ? "page" : undefined}
                aria-disabled={switching || undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  go(m);
                }}
                className={`t-meta relative z-10 flex items-center gap-2 rounded-full px-3 py-2 transition-colors duration-200 active:scale-[0.97] ${
                  active ? "text-paper" : "text-ink-2 hover:text-ink"
                }`}
              >
                <span className={active ? "inline-block size-1.5 rounded-full bg-tally" : "hidden"} aria-hidden />
                <span aria-hidden>
                  {modes[m].track}
                </span>
                <span className={compact ? "sr-only sm:not-sr-only" : ""}>{modes[m].label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
