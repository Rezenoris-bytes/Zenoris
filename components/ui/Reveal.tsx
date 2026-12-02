/**
 * Scroll reveals without per-element JS: elements carry `data-reveal`, one IntersectionObserver
 * (components/system/RevealObserver) adds `.is-in`, and CSS in globals.css does the motion.
 * Hidden states only apply under `html.js`, so content is visible without JavaScript.
 * Reduced motion: the global reduced-motion rule makes the transitions instant.
 */

type Delay = { delay?: number };
const d = (s = 0) => ({ "--d": `${Math.round(s * 1000)}ms` }) as React.CSSProperties;

/** Headline lines slide up out of a mask, staggered 60 ms. `immediate` = on load (CSS keyframes). */
export function RevealLines({
  lines,
  className = "",
  as: Tag = "h2",
  id,
  delay = 0,
  immediate = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  immediate?: boolean;
} & Delay) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          {immediate ? (
            <span className="line-up block" style={{ animationDelay: `${delay * 1000 + i * 60}ms` }}>
              {line}
            </span>
          ) : (
            <span data-reveal="line" className="block" style={d(delay + i * 0.06)}>
              {line}
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/** Content drops in like a clip: 16px from the left plus fade. */
export function FadeIn({ delay = 0, className, children }: { className?: string; children: React.ReactNode } & Delay) {
  return (
    <div data-reveal="" className={className} style={d(delay)}>
      {children}
    </div>
  );
}

/** Same as FadeIn but renders an <li>, for staggered lists. */
export function FadeInItem({ delay = 0, className, children }: { className?: string; children: React.ReactNode } & Delay) {
  return (
    <li data-reveal="" className={className} style={d(delay)}>
      {children}
    </li>
  );
}

/** Hairline that draws left → right when it enters view. */
export function DrawLine({ className = "" }: { className?: string }) {
  return <span aria-hidden data-reveal="draw" className={`block h-px origin-left bg-line-strong ${className}`} />;
}
