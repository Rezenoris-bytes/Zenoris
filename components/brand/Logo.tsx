import geometry from "./logo-geometry.json";

/**
 * ZENORIS wordmark (brand-source/zenoris-logo-v2-source.png → scripts/make-logo.mjs).
 * - Letters: an alpha mask filled with the text colour, so the logo follows light/dark themes.
 * - The "E": three vector bars in the accent orange, positioned from the artwork's measurements.
 *
 * Motion (CSS only, see .logo-* in globals.css; off under reduced motion):
 * - play="load": letters wipe in, then the bars slide in one by one.
 * - play="view": same build-up, started when it scrolls into view (via RevealObserver).
 * - Hovering/focusing the parent link (a `group`) makes the bars shift like an equaliser.
 */
export function Logo({
  height = 18,
  play = "load",
  className = "",
}: {
  /** px height, or "fluid" to fill the parent's width. Override per breakpoint with the --logo-h CSS variable. */
  height?: number | "fluid";
  play?: "load" | "view" | "none";
  className?: string;
}) {
  const size: React.CSSProperties =
    height === "fluid"
      ? { width: "100%", aspectRatio: geometry.aspect }
      : { height: `var(--logo-h, ${height}px)`, aspectRatio: geometry.aspect };
  return (
    <span
      aria-hidden
      data-reveal={play === "view" ? "logo" : undefined}
      className={`logo relative block shrink-0 ${play === "load" ? "logo-play" : ""} ${className}`}
      style={size}
    >
      <span
        className="logo-letters absolute inset-0 bg-ink"
        style={{
          WebkitMaskImage: "url(/brand/zenoris-letters.png)",
          maskImage: "url(/brand/zenoris-letters.png)",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
        }}
      />
      {geometry.bars.map((b, i) => (
        <span
          key={i}
          className="logo-bar absolute bg-tally"
          style={
            {
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.width}%`,
              height: `${b.height}%`,
              "--i": i,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
