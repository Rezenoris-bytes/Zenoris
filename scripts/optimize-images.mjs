// Pre-size images for the static export (Next's runtime optimiser isn't available without a server).
// Usage: node scripts/optimize-images.mjs  — writes .webp next to each source in public/brand and public/photos.
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const dirs = ["public/brand", "public/photos"];
const MAX = 1200; // px on the long edge — enough for the largest slot at 2x

for (const dir of dirs) {
  let files = [];
  try {
    files = await readdir(dir);
  } catch {
    continue;
  }
  for (const f of files) {
    if (!/\.(png|jpe?g)$/i.test(f)) continue;
    const src = path.join(dir, f);
    const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
    await sharp(src).resize(MAX, MAX, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    const [a, b] = [(await stat(src)).size, (await stat(out)).size];
    console.log(`${src} ${Math.round(a / 1024)} KB → ${out} ${Math.round(b / 1024)} KB`);
  }
}
