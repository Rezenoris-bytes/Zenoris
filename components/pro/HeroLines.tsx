"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const LINES = 44; // shared out evenly between the results

/** Fixed per-line wobble values, so every visit draws the same tangle. */
function makeLines(count: number) {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => [rand() * 6.3, rand() * 6.3, rand() * 6.3, 0.6 + rand() * 0.9] as const);
}

/**
 * New technology in, business results out: a moving tangle that straightens into one bundle per result.
 * The pointer moves the point where it straightens; pointing at a result lights up its bundle.
 * Reduced motion draws one still frame. Used for projects with `lines`.
 */
export function HeroLines({
  results,
  fade = false,
}: {
  results: { label: string; href?: string }[];
  /** Fade the left end in, for places where the lines don't start at the screen edge. */
  fade?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const picked = useRef(-1);
  const redraw = useRef<() => void>(() => {});
  const groups = results.length;

  useEffect(() => {
    const el = canvas.current;
    const area = root.current?.closest<HTMLElement>("[data-lines-area], section");
    const ctx = el?.getContext("2d");
    if (!el || !area || !ctx) return;

    const per = Math.round(LINES / groups);
    const lines = makeLines(per * groups);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { u: 0.5, at: -1e9 };
    const lit = new Array<number>(groups).fill(1);
    let w = 0;
    let h = 0;
    let knot = 0.95; // starts tangled almost to the end, then clears
    let ink = "";
    let orange = "";
    let frame = 0;
    let visible = false;

    const readColours = () => {
      const css = getComputedStyle(document.documentElement);
      ink = css.getPropertyValue("--ink-2").trim();
      orange = css.getPropertyValue("--tally").trim();
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      const fade = ctx.createLinearGradient(0, 0, w, 0);
      fade.addColorStop(0, ink);
      fade.addColorStop(Math.max(0.01, Math.min(0.9, knot - 0.14)), ink);
      fade.addColorStop(Math.max(0.02, Math.min(0.98, knot + 0.1)), orange);
      fade.addColorStop(1, orange);
      ctx.strokeStyle = fade;
      ctx.lineWidth = w < 500 ? 1 : 1.6;

      const gap = Math.min(4.6, (h / groups) * 0.066);
      const waves = w < 500 ? 0.62 : 1;
      const step = Math.max(4, w / 130);
      lines.forEach(([a, b, c, speed], i) => {
        const g = Math.floor(i / per);
        const target = ((g + 0.5) / groups) * h + ((i % per) - (per - 1) / 2) * gap;
        ctx.globalAlpha = lit[g];
        ctx.beginPath();
        for (let x = 0; ; x += step) {
          const px = Math.min(x, w);
          const u = px / w;
          let mess = Math.max(0, Math.min(1, (knot + 0.13 - u) / 0.5));
          mess = mess * mess * (3 - 2 * mess);
          const f = u * waves;
          const loose =
            h / 2 +
            h * 0.44 * Math.sin(f * 11 * speed + a + t * 0.35) * Math.cos(f * 19 * speed + b - t * 0.27) +
            h * 0.055 * Math.sin(f * 40 + c + t * 0.5);
          ctx.lineTo(px, target + (loose - target) * mess);
          if (px === w) break;
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };

    const settle = () => {
      for (let g = 0; g < groups; g++) {
        const goal = picked.current < 0 || picked.current === g ? 1 : 0.18;
        lit[g] = still.matches ? goal : lit[g] + (goal - lit[g]) * 0.12;
      }
    };
    const drawStill = () => {
      knot = 0.55;
      settle();
      draw(0);
    };
    const tick = (ms: number) => {
      const following = performance.now() - pointer.at < 2500;
      const goal = following ? Math.max(0.12, Math.min(0.74, pointer.u)) : 0.56 + 0.1 * Math.sin(ms / 2600);
      knot += (goal - knot) * 0.045;
      settle();
      draw(ms);
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!w) return;
      if (still.matches) drawStill();
      else if (visible) frame = requestAnimationFrame(tick);
    };
    redraw.current = () => still.matches && w > 0 && drawStill();

    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      run();
    });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    const theme = new MutationObserver(() => {
      readColours();
      redraw.current();
    });
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      pointer.u = (e.clientX - box.left) / box.width;
      pointer.at = performance.now();
    };

    readColours();
    size.observe(el);
    inView.observe(el);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    area.addEventListener("pointermove", move);
    still.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      inView.disconnect();
      theme.disconnect();
      area.removeEventListener("pointermove", move);
      still.removeEventListener("change", run);
    };
  }, [groups]);

  const pick = (i: number) => {
    picked.current = i;
    redraw.current();
  };

  const label =
    "flex min-h-11 items-center font-[family-name:var(--font-display)] text-[clamp(1.0625rem,0.8rem+0.95vw,1.75rem)] font-medium leading-tight tracking-[-0.03em]";

  return (
    <div ref={root} className="flex min-h-[240px] lg:min-h-[170px] flex-1 items-stretch">
      <div className="relative min-w-0 flex-1">
        <canvas
          ref={canvas}
          aria-hidden
          className={`absolute inset-0 size-full ${fade ? "[mask-image:linear-gradient(to_right,transparent,#000_14%)]" : ""}`}
        />
      </div>
      <ul className="flex w-[42%] shrink-0 flex-col pl-3 pr-[calc(max(0px,(100%_-_1320px)/2)_+_var(--gutter))] sm:w-auto sm:pl-6">
        {results.map((r, i) => (
          <li
            key={r.label}
            className="flex flex-1 items-center"
            onPointerEnter={() => pick(i)}
            onPointerLeave={() => pick(-1)}
            onFocus={() => pick(i)}
            onBlur={() => pick(-1)}
          >
            {r.href ? (
              <Link href={r.href} className={`${label} underline-offset-4 hover:underline`}>
                {r.label}
              </Link>
            ) : (
              <span className={label}>{r.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
