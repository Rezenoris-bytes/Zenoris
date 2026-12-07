import sharp from "sharp";
const src = "brand-source/zenoris-logo-source.png";
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const glyph = Buffer.alloc(W * H * 4), accent = Buffer.alloc(W * H * 4);
let minX = W, minY = H, maxX = 0, maxY = 0, ar = 0, ag = 0, ab = 0, an = 0;
for (let i = 0; i < W * H; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b), sat = max - min;
  const isOrange = r > 150 && r - b > 90 && sat > 90;
  const lum = max;
  if (lum > 40) { const x = i % W, y = (i / W) | 0; minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  if (isOrange) { accent.set([r, g, b, 255], i * 4); ar += r; ag += g; ab += b; an++; }
  else { glyph.set([255, 255, 255, Math.min(255, Math.max(0, (lum - 30) * 1.25))], i * 4); }
}
const pad = 6, box = { left: Math.max(0, minX - pad), top: Math.max(0, minY - pad), width: Math.min(W, maxX - minX + 2 * pad), height: Math.min(H, maxY - minY + 2 * pad) };
for (const [buf, name] of [[glyph, "zenoris-glyph"], [accent, "zenoris-accent"]]) {
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } }).extract(box).resize({ height: 120 }).png({ compressionLevel: 9 }).toFile(`public/brand/${name}.png`);
}
console.log("box", box, "aspect", (box.width / box.height).toFixed(3), "accent", "#" + [ar / an, ag / an, ab / an].map(v => Math.round(v).toString(16).padStart(2, "0")).join(""));
