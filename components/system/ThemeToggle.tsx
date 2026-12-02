"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

/** The theme lives on <html data-theme> (set before paint by the boot script); React just subscribes to it. */
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = () => (document.documentElement.dataset.theme as Theme) ?? "light";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme ? dark : undefined}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-line-strong ${className}`}
    >
      {/* both icons render on the server; CSS shows the right one before hydration */}
      <Sun aria-hidden className="hidden size-[18px] [[data-theme=dark]_&]:block" strokeWidth={1.6} />
      <Moon aria-hidden className="block size-[18px] [[data-theme=dark]_&]:hidden" strokeWidth={1.6} />
    </button>
  );
}
