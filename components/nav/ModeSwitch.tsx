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
      <ul className={`flex items-center rounded-full border border-line ${compact ? "p-0.5" : "p-1"}`}>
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
                className={`t-meta relative z-10 flex items-center gap-1.5 rounded-full transition-colors duration-200 active:scale-[0.97] ${
                  compact ? "px-2.5 py-1 text-[12px] tracking-[0.02em]" : "px-3 py-2"
                } ${active ? "text-paper" : "text-ink-2 hover:text-ink"}`}
              >
                <span className={active ? "inline-block size-1.5 rounded-full bg-tally" : "hidden"} aria-hidden />
                {!compact && <span aria-hidden>{modes[m].track}</span>}
                {compact ? (
                  <>
                    <span className="sm:hidden">{modes[m].short}</span>
                    <span className="hidden sm:inline">{modes[m].label}</span>
                  </>
                ) : (
                  <span>{modes[m].label}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
