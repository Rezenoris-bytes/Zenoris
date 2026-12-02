"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import { site } from "@/content/site";
import { visibleSections as sections } from "@/content/visibility";
import { useMode } from "@/components/system/ModeTransition";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { ModeSwitch } from "./ModeSwitch";
import { MobileMenu } from "./MobileMenu";
import { timecode } from "@/components/timeline/timecode";

export function SiteHeader() {
  const { mode, go } = useMode();
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const tcRef = useRef<HTMLSpanElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    setCompact(y > 120);
    if (tcRef.current) tcRef.current.textContent = timecode(y / 3);
  });
  useEffect(() => {
    if (tcRef.current) tcRef.current.textContent = timecode(window.scrollY / 3);
  }, [mode]);

  const home = mode === "personal" ? "/personal" : "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color] duration-300 ${
        compact ? "h-[52px] border-line bg-paper" : "h-[var(--header-h)] border-transparent bg-paper/0"
      }`}
    >
      <div className="container-x flex h-full items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href={home} className="font-semibold tracking-[-0.04em] text-[1.15rem]" aria-label={`${site.monogram} — ${site.name}, home`}>
            {site.monogram}
          </Link>
          <span className="t-meta hidden text-ink-2 tabular-nums md:inline" aria-hidden>
            <span className="mr-2 inline-block size-1.5 rounded-full bg-tally align-middle" />
            <span ref={tcRef}>00:00:00:00</span>
          </span>
        </div>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {sections[mode].map((s) => (
              <li key={s.id}>
                <a
                  href={`${home}#${s.id}`}
                  onClick={(e) => {
                    if (window.location.pathname === home) return; // native anchor
                    e.preventDefault();
                    go(mode, s.id);
                  }}
                  className="link-line text-[0.9rem] text-ink-2 transition-colors hover:text-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ModeSwitch id="header" compact />
          <ThemeToggle className="hidden sm:grid" />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden className="size-[18px]" strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
