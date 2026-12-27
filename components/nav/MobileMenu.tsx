"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { navLinks } from "@/content/visibility";

/** Native <dialog>: focus trapping, Esc and inert background come from the platform. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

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
          <span className="text-[15px] text-ink-2">Menu</span>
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
            navLinks.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.04 }}
              >
                <Link href={s.href} onClick={onClose} className="t-h2 block border-b border-line-strong py-4">
                  {s.label}
                </Link>
              </motion.li>
            ))}
        </ol>

        <a href={`mailto:${site.email}`} className="mt-8 text-[16px] text-ink-2">
          {site.email}
        </a>
      </div>
    </dialog>
  );
}
