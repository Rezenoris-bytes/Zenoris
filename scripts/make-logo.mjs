// Builds the header logo from the supplied artwork (brand-source/zenoris-logo-v2-source.png, white + orange on black):
//  - public/brand/zenoris-letters.png : the white letters as an alpha mask (filled with the text colour in CSS,
//    so the logo works in light and dark themes)
//  - components/brand/logo-geometry.json : the orange "E" as three rectangles (drawn as vector bars, animated)
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SRC = "brand-source/zenoris-logo-v2-source.png";
const OUT_H = 200; // px tall mask: crisp at 2–3× device pixel ratio for a ~20px header logo

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const isOrange = (r, g, b) => r > 170 && r - b > 100 && g < 160;

let minX = W, minY = H, maxX = 0, maxY = 0;
const orangeRows = new Map(); // y -> [minX, maxX]
const letters = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const x = i % W, y = (i / W) | 0;
  const lum = Math.max(r, g, b);
  if (lum > 60) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  if (isOrange(r, g, b)) {
    const row = orangeRows.get(y) ?? [x, x];
    orangeRows.set(y, [Math.min(row[0], x), Math.max(row[1], x)]);
  } else if (Math.min(r, g, b) > 60) {
    // white/grey letter pixel → alpha from brightness (keeps anti-aliasing)
    letters.set([255, 255, 255, Math.min(255, Math.round((Math.min(r, g, b) - 40) * 1.25))], i * 4);
  }
}

// group orange rows into bars (runs of consecutive y)
const ys = [...orangeRows.keys()].sort((a, b) => a - b);
const bars = [];
for (const y of ys) {
  const last = bars.at(-1);
  const [x0, x1] = orangeRows.get(y);
  if (last && y - last.y1 <= 2) { last.y1 = y; last.x0 = Math.min(last.x0, x0); last.x1 = Math.max(last.x1, x1); }
  else bars.push({ y0: y, y1: y, x0, x1 });
}
const real = bars.filter((b) => b.y1 - b.y0 > 8); // drop anti-alias specks

const box = { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
const pct = (v, total) => +(v * 100 / total).toFixed(3);
const geometry = {
  aspect: +(box.width / box.height).toFixed(4),
  bars: real.map((b) => ({
    left: pct(b.x0 - box.left, box.width),
    top: pct(b.y0 - box.top, box.height),
    width: pct(b.x1 - b.x0 + 1, box.width),
    height: pct(b.y1 - b.y0 + 1, box.height),
  })),
};

await sharp(letters, { raw: { width: W, height: H, channels: 4 } }).extract(box).resize({ height: OUT_H }).png({ compressionLevel: 9 }).toFile("public/brand/zenoris-letters.png");
await writeFile("components/brand/logo-geometry.json", JSON.stringify(geometry, null, 2) + "\n");
console.log(JSON.stringify({ box, ...geometry }));
