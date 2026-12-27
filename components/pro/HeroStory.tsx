"use client";

import { useEffect, useRef, useState } from "react";

type Ctx = CanvasRenderingContext2D;
type Point = { x: number; y: number };
/** One bar piece: centre, width and height. Neighbours touch, so a row of them reads as one bar. */
type Piece = Point & { w: number; h: number };

const WORD = ["real", "work"];
const INTRO = 1900;
const MORPH = 1900;

const cut = (c: Ctx) => {
  c.globalCompositeOperation = "destination-out";
};

/* Each result as a shape on a 100 × 100 board. */
const bag = (c: Ctx) => {
  c.lineWidth = 9;
  c.beginPath();
  c.arc(50, 32, 21, Math.PI, 0);
  c.stroke();
  c.beginPath();
  c.moveTo(12, 32);
  c.lineTo(88, 32);
  c.lineTo(97, 98);
  c.lineTo(3, 98);
  c.fill();
  cut(c);
  c.lineWidth = 8;
  c.beginPath();
  c.arc(50, 50, 19, 0, Math.PI);
  c.stroke();
};
const envelope = (c: Ctx) => {
  c.beginPath();
  c.roundRect(1, 14, 98, 72, 7);
  c.fill();
  cut(c);
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(2, 20);
  c.lineTo(50, 58);
  c.lineTo(98, 20);
  c.stroke();
};
const bubble = (c: Ctx) => {
  c.beginPath();
  c.roundRect(4, 8, 92, 64, 20);
  c.fill();
  c.beginPath();
  c.moveTo(20, 66);
  c.lineTo(20, 98);
  c.lineTo(54, 68);
  c.fill();
  cut(c);
  for (const x of [27, 50, 73]) {
    c.beginPath();
    c.arc(x, 40, 8.5, 0, 7);
    c.fill();
  }
};
const calendar = (c: Ctx) => {
  c.beginPath();
  c.roundRect(5, 12, 90, 86, 8);
  c.fill();
  c.fillRect(24, 1, 9, 16);
  c.fillRect(67, 1, 9, 16);
  cut(c);
  c.fillRect(5, 31, 90, 6);
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(30, 67);
  c.lineTo(45, 81);
  c.lineTo(71, 52);
  c.stroke();
};

/** Technologies around the picture. `x` and `y` are where the dot sits, as a share of the picture area. */
const tech = [
  { name: "Next.js", x: 0.2, y: 0.1 },
  { name: "Python", x: 0.28, y: 0.27 },
  { name: "PostgreSQL", x: 0.17, y: 0.44 },
  { name: "RAG", x: 0.27, y: 0.6 },
  { name: "NestJS", x: 0.18, y: 0.76 },
  { name: "n8n", x: 0.26, y: 0.93 },
  { name: "React", x: 0.74, y: 0.08 },
  { name: "Embeddings", x: 0.82, y: 0.25 },
  { name: "FastAPI", x: 0.72, y: 0.42 },
  { name: "Razorpay", x: 0.81, y: 0.59 },
  { name: "Knowledge graphs", x: 0.73, y: 0.76 },
  { name: "Airtable", x: 0.8, y: 0.93 },
];
/** On phones only the technologies in use are shown, in these places above the picture. */
const phoneSlots = [
  { x: 0.57, y: 0.05 },
  { x: 0.08, y: 0.05 },
  { x: 0.25, y: 0.15 },
  { x: 0.68, y: 0.15 },
];

/** The loop: "I turn it into" the giant word, then each result, with the technology that project really uses. */
const scenes: { caption: string; draw?: (c: Ctx) => void; uses: string[] }[] = [
  { caption: "for your business.", uses: [] },
  { caption: "a shop that sells.", draw: bag, uses: ["Next.js", "NestJS", "PostgreSQL", "Razorpay"] },
  { caption: "a sorted inbox.", draw: envelope, uses: ["Embeddings", "Python", "RAG", "FastAPI"] },
  { caption: "faster answers.", draw: bubble, uses: ["Knowledge graphs", "Python", "RAG"] },
  { caption: "bookings on autopilot.", draw: calendar, uses: ["React", "n8n", "Airtable"] },
];
const holdFor = (i: number) => (i === 0 ? 2800 : 2400);

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const rand = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Draws something off screen and cuts it into rows of bar pieces. */
function toPieces(w: number, h: number, pitch: number, paint: (c: Ctx) => void): Piece[] {
  const board = document.createElement("canvas");
  board.width = Math.ceil(w);
  board.height = Math.ceil(h);
  const c = board.getContext("2d", { willReadFrequently: true })!;
  paint(c);
  const data = c.getImageData(0, 0, board.width, board.height).data;
  const step = Math.max(3, pitch * 0.4);
  const pieces: Piece[] = [];
  for (let x = step / 2; x < w; x += step) {
    for (let y = pitch / 2; y < h; y += pitch) {
      if (data[(Math.floor(y) * board.width + Math.floor(x)) * 4 + 3] > 120) pieces.push({ x, y, w: step + 0.6, h: pitch * 0.64 });
    }
  }
  return pieces;
}

/** Technology names float, orange lines pick some out, and their dashes build the giant word and then each result. */
export function HeroStory() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    const box = frameBox.current;
    const area = el?.closest<HTMLElement>("section");
    const c = el?.getContext("2d");
    if (!el || !box || !area || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const font = getComputedStyle(area.querySelector("h1")!).fontFamily;
    const field = document.createElement("canvas");
    const glow = tech.map(() => 0);
    const pointer = { x: 0, y: 0, at: -1e9, force: 0 };
    let ink = "";
    let orange = "";
    let w = 0;
    let h = 0;
    let dpr = 1;
    let phone = false;
    let art = { x: 0, y: 0, w: 0, h: 0 };
    let pictures: Piece[][] = [];
    let count = 0;
    let index = -1; // -1 = the opening, before the first picture
    let since = -1;
    let last = 0;
    let told = 0;
    let raf = 0;
    let visible = false;
    let gone = false;

    const nodeAt = (i: number, uses: string[], now: number): Point => {
      const slot = phone ? phoneSlots[Math.max(0, uses.indexOf(tech[i].name))] : tech[i];
      const drift = phone ? 2 : Math.min(6, art.h / 70);
      return {
        x: art.x + slot.x * art.w + Math.sin(now / 1900 + i * 2.1) * drift,
        y: art.y + slot.y * art.h + Math.cos(now / 2300 + i * 1.7) * drift,
      };
    };

    const paintField = () => {
      field.width = w * dpr;
      field.height = h * dpr;
      const f = field.getContext("2d")!;
      f.scale(dpr, dpr);
      f.fillStyle = ink;
      for (let y = art.y - 24, r = 0; y < art.y + art.h + 24; y += 11, r++) {
        const edge = clamp(Math.min(y - art.y + 24, art.y + art.h + 24 - y) / 70);
        for (let x = 4, q = 0; x < w; x += 13, q++) {
          const v = rand(r * 211 + q * 17);
          if (v < 0.42) continue;
          f.globalAlpha = (0.05 + (v - 0.42) * 0.17) * edge;
          f.fillRect(x, y, 7, 1.6);
        }
      }
    };

    const build = () => {
      const lines = phone ? WORD : [WORD.join(" ")];
      const probe = field.getContext("2d")!;
      probe.font = `500 100px ${font}`;
      const widest = Math.max(...lines.map((t) => probe.measureText(t).width - t.length * 5));
      const lead = 0.86;
      const size = Math.min((art.w / widest) * 100, (art.h * 0.96) / (lines.length * lead));
      const wordW = (widest / 100) * size;
      const wordH = lines.length * lead * size;
      const word = toPieces(wordW + 8, wordH, Math.max(4.5, size / (phone ? 28 : 34)), (b) => {
        b.font = `500 ${size}px ${font}`;
        b.letterSpacing = `${-0.05 * size}px`;
        b.textAlign = "center";
        lines.forEach((t, i) => b.fillText(t, wordW / 2 + 4 - 0.025 * size, (i * lead + 0.77) * size));
      }).map((p) => ({ ...p, x: p.x + art.x + (art.w - wordW) / 2 - 4, y: p.y + art.y + (art.h - wordH) / 2 }));

      const s = phone ? Math.min(art.w * 0.66, art.h * 0.7) : Math.min(art.h * 0.94, art.w * 0.32);
      const left = art.x + (art.w - s) / 2;
      const top = phone ? art.y + art.h - s - 4 : art.y + (art.h - s) / 2;
      pictures = scenes.map((sc) =>
        sc.draw
          ? toPieces(s, s, s / (phone ? 25 : 29), (b) => {
              b.scale(s / 100, s / 100);
              sc.draw!(b);
            }).map((p) => ({ ...p, x: p.x + left, y: p.y + top }))
          : word,
      );
      count = Math.max(...pictures.map((p) => p.length));
    };
    const pieceOf = (list: Piece[], i: number) => list[Math.floor((i * list.length) / count)];

    /** Lines from the technology in use to the edge of the picture. */
    const drawLines = (i: number, grown: number, now: number) => {
      const { uses } = scenes[i];
      if (!uses.length || grown <= 0) return;
      const list = pictures[i];
      c.strokeStyle = orange;
      c.fillStyle = orange;
      c.lineWidth = 1.6;
      for (const name of uses) {
        const from = nodeAt(tech.findIndex((t) => t.name === name), uses, now);
        let to = list[0];
        let best = Infinity;
        for (const p of list) {
          const d = Math.hypot(p.x - from.x, (p.y - from.y) * (phone ? 1 : 3));
          if (d < best) {
            best = d;
            to = p;
          }
        }
        const x = from.x + (to.x - from.x) * grown;
        const y = from.y + (to.y - from.y) * grown;
        c.beginPath();
        c.moveTo(from.x, from.y);
        c.lineTo(x, y);
        c.stroke();
      }
    };

    const drawNames = (uses: string[], rest: number, dt: number, now: number) => {
      const size = phone ? 15 : Math.max(16, Math.min(23, w / 62));
      c.font = `500 ${size}px ${font}`;
      c.textBaseline = "middle";
      tech.forEach((t, i) => {
        const on = uses.includes(t.name);
        const goal = on ? 1 : phone ? 0 : rest;
        glow[i] += (goal - glow[i]) * Math.min(1, dt / 220);
        if (glow[i] < 0.02 || (phone && !on)) return;
        const p = nodeAt(i, uses, now);
        const before = !phone && t.x < 0.5;
        c.globalAlpha = glow[i];
        c.fillStyle = on ? orange : ink;
        c.beginPath();
        c.arc(p.x, p.y, on ? 4.5 : 2.5, 0, 7);
        c.fill();
        c.fillStyle = ink;
        c.textAlign = before ? "right" : "left";
        c.fillText(t.name, p.x + (before ? -13 : 13), p.y + 1);
      });
      c.globalAlpha = 1;
    };

    const draw = (now: number, dt: number, morph: number) => {
      c.clearRect(0, 0, w, h);
      c.drawImage(field, 0, 0, w, h);
      pointer.force += ((now - pointer.at < 1600 ? 1 : 0) - pointer.force) * 0.09;
      const reach = phone ? 60 : 110;

      if (pointer.force > 0.02) {
        c.fillStyle = orange;
        const top = art.y - 24;
        const r0 = Math.max(0, Math.floor((pointer.y - reach - top) / 11));
        const r1 = Math.min(Math.floor((art.h + 47) / 11), Math.ceil((pointer.y + reach - top) / 11));
        for (let r = r0; r <= r1; r++) {
          for (let q = Math.max(0, Math.floor((pointer.x - reach) / 13)); q * 13 < pointer.x + reach; q++) {
            const near = 1 - Math.hypot(4 + q * 13 - pointer.x, top + r * 11 - pointer.y) / reach;
            if (near <= 0 || rand(r * 211 + q * 17) < 0.42) continue;
            c.globalAlpha = near * 0.7 * pointer.force;
            c.fillRect(4 + q * 13, top + r * 11, 7, 1.6);
          }
        }
        c.globalAlpha = 1;
      }

      const next = (index + 1) % scenes.length;
      const moving = morph > 0;
      const uses = moving ? scenes[next].uses : scenes[Math.max(0, index)].uses;
      if (index >= 0) drawLines(index, 1 - clamp(morph * 5), now);
      if (moving) drawLines(next, ease(clamp((morph - 0.55) / 0.45)), now);

      // while they travel, the dashes stream through the technology that makes the next picture
      const via = moving ? (uses.length ? uses.map((n) => nodeAt(tech.findIndex((t) => t.name === n), uses, now)) : phone ? [] : tech.map((_, i) => nodeAt(i, uses, now))) : [];
      const to = pictures[moving ? next : index];
      const from = index >= 0 ? pictures[index] : null;
      c.fillStyle = orange;
      c.beginPath();
      for (let i = 0; i < count; i++) {
        const b = pieceOf(to, i);
        let { x, y, w: pw, h: ph } = b;
        if (moving) {
          const k = ease(clamp(morph * 1.6 - rand(i) * 0.6));
          const a = from ? pieceOf(from, i) : { x: rand(i * 3) * w, y: art.y + rand(i * 5) * art.h, w: 7, h: 1.6 };
          const mid = via.length ? via[Math.floor(rand(i * 11) * via.length)] : { x: art.x + rand(i * 7) * art.w, y: art.y + rand(i * 13) * art.h };
          const mx = 2 * (mid.x + (rand(i * 17) - 0.5) * 46) - (a.x + b.x) / 2;
          const my = 2 * (mid.y + (rand(i * 19) - 0.5) * 30) - (a.y + b.y) / 2;
          const u = 1 - k;
          x = u * u * a.x + 2 * u * k * mx + k * k * b.x;
          y = u * u * a.y + 2 * u * k * my + k * k * b.y;
          const loose = Math.sin(k * Math.PI);
          pw = (a.w * u + b.w * k) * (1 - loose) + 8 * loose;
          ph = (a.h * u + b.h * k) * (1 - loose) + 1.8 * loose;
        }
        if (pointer.force > 0.02) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < reach) {
            const f = (1 - d / reach) * pointer.force;
            x += (dx / d) * f * f * 60 + (rand(i) - 0.5) * f * 34;
            y += (dy / d) * f * f * 60 + (rand(i * 3) - 0.5) * f * 34;
            ph *= 1 - f * 0.6;
          }
        }
        c.rect(x - pw / 2, y - ph / 2, pw, ph);
      }
      c.fill();
      // the giant word needs the whole width, so the names leave before it forms
      const wordIsNear = moving ? next === 0 && morph > 0.4 : index === 0;
      drawNames(uses, wordIsNear ? 0 : 0.42, dt, now);
    };

    const drawStill = () => {
      index = 0;
      since = -1;
      told = 0;
      setScene(0);
      glow.fill(0);
      draw(0, 0, 0);
    };
    const tick = (now: number) => {
      if (since < 0) since = now;
      const dt = Math.min(60, now - last);
      last = now;
      const t = now - since;
      const m = index < 0 ? t / INTRO : (t - holdFor(index)) / MORPH;
      const next = (index + 1) % scenes.length;
      if (m > 0.45 && told !== next) {
        told = next;
        setScene(next);
      }
      if (m >= 1) {
        index = next;
        since = now;
        draw(now, dt, 0);
      } else draw(now, dt, Math.max(index < 0 ? 0.0001 : 0, m));
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!w || !count) return;
      if (still.matches) drawStill();
      else if (visible) raf = requestAnimationFrame(tick);
    };

    const readTheme = () => {
      const css = getComputedStyle(document.documentElement);
      ink = css.getPropertyValue("--ink").trim();
      orange = css.getPropertyValue("--tally").trim();
    };
    const measure = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      phone = w < 768;
      el.width = w * dpr;
      el.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const outer = el.getBoundingClientRect();
      const inner = box.getBoundingClientRect();
      art = { x: inner.left - outer.left, y: inner.top - outer.top, w: inner.width, h: inner.height };
      if (art.w < 40 || art.h < 40) return; // styles not in yet
      paintField();
      build();
      run();
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.at = performance.now();
    };

    readTheme();
    const size = new ResizeObserver(measure);
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    const theme = new MutationObserver(() => {
      readTheme();
      if (!w) return;
      paintField();
      if (still.matches) drawStill();
    });
    // the giant word is cut from the headline font, so wait for it
    document.fonts.load(`500 100px ${font}`, WORD.join(" ")).catch(() => {}).then(() => {
      if (gone) return;
      size.observe(el);
      size.observe(box);
      inView.observe(el);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      area.addEventListener("pointermove", move);
      still.addEventListener("change", run);
    });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      size.disconnect();
      inView.disconnect();
      theme.disconnect();
      area.removeEventListener("pointermove", move);
      still.removeEventListener("change", run);
    };
  }, []);

  const display = "font-[family-name:var(--font-display)] tracking-[-0.045em]";
  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full" />
      <h1 id="hero-title" className={`${display} text-balance text-[clamp(2.125rem,min(5.2vw,8vh),4.75rem)] leading-[1.02]`}>
        <span className="sr-only">Technology keeps changing. I turn it into real work for your business.</span>
        <span aria-hidden>
          Technology keeps changing. <br className="hidden sm:block" />I turn it into
        </span>
      </h1>
      <div ref={frameBox} aria-hidden className="my-[clamp(0.75rem,2.5vh,1.75rem)] min-h-[170px] w-full flex-1" />
      <p aria-hidden className={`${display} overflow-hidden pb-1 text-[clamp(1.625rem,min(3.4vw,5vh),2.75rem)] leading-[1.1]`}>
        <span key={scene} className="line-up block whitespace-nowrap">
          {scenes[scene].caption}
        </span>
      </p>
    </>
  );
}
