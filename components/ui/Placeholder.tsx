/**
 * Visible marker for content that hasn't been supplied yet. Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=false in production
 * to hide unfinished items instead (components check `showPlaceholders`).
 */
import { showPlaceholders } from "@/content/visibility";
export { showPlaceholders };

export function Placeholder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!showPlaceholders) return null;
  return (
    <span
      className={`t-meta inline-flex items-center gap-2 border border-dashed border-line-strong px-2 py-1 text-xs text-ink-2 ${className}`}
    >
      <span aria-hidden className="inline-block size-1.5 rounded-full border border-ink-2" />
      To add · {children}
    </span>
  );
}
