"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { visibleSections as sections } from "@/content/visibility";
import { useMode } from "@/components/system/ModeTransition";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { ModeSwitch } from "./ModeSwitch";

/** Native <dialog>: focus trapping, Esc and inert background come from the platform. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { mode, go } = useMode();
  const home = mode === "personal" ? "/personal" : "/";

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-transparent"
    >
      <div className="container-x flex h-full flex-col pb-8">
        <div className="flex h-[var(--header-h)] items-center justify-between">
          <span className="t-meta text-ink-2">Menu</span>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full border border-line"
            aria-label="Close menu"
          >
            <X aria-hidden className="size-[18px]" strokeWidth={1.6} />
          </button>
        </div>

        <ol className="mt-6 flex-1 space-y-1">
          {open &&
            sections[mode].map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.04 }}
              >
                <a
                  href={`${home}#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    go(mode, s.id);
                  }}
                  className="flex items-baseline gap-4 border-b border-line py-3"
                >
                  <span className="t-meta w-6 text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h2">{s.label}</span>
                </a>
              </motion.li>
            ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div onClick={onClose}>
            <ModeSwitch id="menu" />
          </div>
          <ThemeToggle />
        </div>
        <a href={`mailto:${site.email}`} className="t-meta mt-6 text-ink-2">
          {site.email}
        </a>
      </div>
    </dialog>
  );
}
