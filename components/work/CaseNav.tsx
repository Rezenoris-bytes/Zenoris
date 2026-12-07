"use client";

import { useEffect, useState } from "react";

/** Sticky mini-nav for a case study: jump to a section; the one in view is highlighted. */
export function CaseNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-[var(--header-h)] z-30 -mx-[var(--gutter)] border-b border-line bg-paper/90 px-[var(--gutter)] backdrop-blur-md">
      <ol className="flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
        {items.map((i, n) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={`t-meta flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                active === i.id ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
              }`}
            >
              <span className="opacity-60">{String(n + 1).padStart(2, "0")}</span>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
