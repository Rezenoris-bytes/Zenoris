"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/content/site";
import { useMode } from "@/components/system/ModeTransition";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { Logo } from "@/components/brand/Logo";
import { ModeSwitch } from "./ModeSwitch";
import { MobileMenu } from "./MobileMenu";

/**
 * Logo left; on the right a compact mode toggle, a "Let's talk" pill, theme toggle and a Menu pill.
 * Section links live in the menu sheet at every width, which keeps the bar quiet.
 */
export function SiteHeader() {
  const { mode, go } = useMode();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const home = mode === "personal" ? "/personal" : "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b border-line transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-full items-center justify-between gap-3">
        <Link href={home} aria-label={`Zenoris — ${site.name}, home`} className="group py-2">
          <Logo height={16} className="[--logo-h:12px] min-[400px]:[--logo-h:14px] sm:[--logo-h:16px]" />
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ModeSwitch id="header" compact />
          <a
            href={`${home}#contact`}
            onClick={(e) => {
              if (window.location.pathname === home) return;
              e.preventDefault();
              go(mode, "contact");
            }}
            className="t-meta hidden rounded-full bg-ink px-3.5 py-1.5 text-[12px] tracking-[0.03em] text-paper transition-opacity hover:opacity-85 md:inline-block"
          >
            Let&apos;s talk
          </a>
          <ThemeToggle className="hidden sm:grid" />
          <button
            type="button"
            className="t-meta flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 text-[12px] tracking-[0.03em] transition-colors hover:border-ink"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            Menu
            <span aria-hidden className="flex flex-col gap-[3px]">
              <span className="block h-px w-3 bg-current" />
              <span className="block h-px w-3 bg-current" />
            </span>
          </button>
        </div>
      </div>
      {/* crosshair on the hairline — a small studio-grid detail */}
      <span aria-hidden className="pointer-events-none absolute -bottom-[7px] left-1/2 hidden -translate-x-1/2 font-mono text-[12px] leading-none text-ink-2 md:block">
        +
      </span>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
