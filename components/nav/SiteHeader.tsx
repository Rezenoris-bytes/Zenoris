"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/content/site";
import { navLinks } from "@/content/visibility";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { Logo } from "@/components/brand/Logo";
import { MobileMenu } from "./MobileMenu";

/** Logo left, section links right. Below `md` the links move into the menu sheet. */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b border-line transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-full items-center justify-between gap-4">
        <Link href="/" aria-label={`Zenoris — ${site.name}, home`} className="group py-2">
          <Logo height={16} className="[--logo-h:14px] sm:[--logo-h:16px]" />
        </Link>

        <div className="flex items-center gap-3 lg:gap-5">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center">
              {navLinks
                .filter((l) => l.id !== "contact")
                .map((l) => (
                  <li key={l.id}>
                    <Link href={l.href} className="block px-2.5 py-2.5 text-[15px] text-ink-2 transition-colors hover:text-ink lg:px-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
          <Link
            href="/#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-[15px] text-paper transition-opacity hover:opacity-85 md:inline-block"
          >
            Let&apos;s connect
          </Link>
          <ThemeToggle className="!size-10" />
          <button
            type="button"
            className="flex h-10 items-center gap-2.5 rounded-full border border-line-strong px-4 text-[15px] transition-colors hover:border-ink md:hidden"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            Menu
            <span aria-hidden className="flex flex-col gap-[4px]">
              <span className="block h-px w-3.5 bg-current" />
              <span className="block h-px w-3.5 bg-current" />
            </span>
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
