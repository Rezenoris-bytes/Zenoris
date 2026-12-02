// Post-build fix for `output: "export"` (Next 16.3): segment-prefetch payloads are written as nested folders,
//   out/personal/__next.personal/__PAGE__.txt
// but the client router requests the flattened name,
//   /personal/__next.personal.__PAGE__.txt
// Static hosts (Cloudflare, serve, …) then answer 404 and every prefetch fails. Copy each nested file to the
// flattened name the router asks for. Originals are kept. Runs automatically after `next build` (package.json).
import { copyFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT = "out";
let copied = 0;

async function filesUnder(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await filesUnder(p)));
    else out.push(p);
  }
  return out;
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const f of await filesUnder(p)) {
        const rel = path.relative(p, f).split(path.sep);
        const target = path.join(dir, [e.name, ...rel].join("."));
        await copyFile(f, target);
        copied++;
      }
    } else if (e.name !== "_next") {
      await walk(p);
    }
  }
}

try {
  await stat(OUT);
} catch {
  console.error(`flatten-rsc: no ./${OUT} folder — run next build first`);
  process.exit(1);
}
await walk(OUT);
console.log(`flatten-rsc: wrote ${copied} flattened prefetch file(s) in ./${OUT}`);
