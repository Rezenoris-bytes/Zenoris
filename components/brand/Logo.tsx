/**
 * ZENORIS wordmark, built from the supplied artwork (brand-source/zenoris-logo-source.png → scripts/make-logo.mjs):
 * the letters are an alpha mask filled with the current ink colour, so it works in light and dark;
 * the orange bar is a separate transparent PNG that keeps its colour.
 */
const RATIO = 679 / 120;

export function Logo({ height = 18, className = "" }: { height?: number; className?: string }) {
  const width = Math.round(height * RATIO);
  return (
    <span aria-hidden className={`relative inline-block shrink-0 ${className}`} style={{ width, height }}>
      <span
        className="absolute inset-0 bg-ink"
        style={{
          WebkitMaskImage: "url(/brand/zenoris-glyph.png)",
          maskImage: "url(/brand/zenoris-glyph.png)",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static asset, export build */}
      <img src="/brand/zenoris-accent.png" alt="" width={width} height={height} className="absolute inset-0 size-full" />
    </span>
  );
}
