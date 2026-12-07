# Vignesh M — portfolio ("Two Tracks")

One site, two tracks: **V1 Professional** (`/`) and **V2 Personal** (`/personal`). The site borrows the grammar of a
video-editing timeline: timecodes, clips, a playhead, and a "cut" when you switch tracks.

- Research, direction, design system, validation: [`docs/`](docs/) (01 → 04), screenshots in `docs/screenshots`,
  Lighthouse reports in `docs/lighthouse`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000 — placeholders visible
npm run build        # static export → ./out (production rules: placeholders hidden)
npm start            # serve ./out locally
```

## Branches

| Branch | Purpose |
|---|---|
| `main` | Production. Every push deploys the live site. Only merge finished, reviewed work here. |
| `dev` | Day-to-day work. Cloudflare builds a preview URL for it. Merge `dev` → `main` to release. |

## Edit content (no component changes needed)

| File | What |
|---|---|
| `content/site.ts` | name, role, email, socials, portrait, motto, résumé path |
| `content/work/*.json` | one file per case study (schema: `content/work/schema.ts`) — header, problem, POC goal, architecture, build decisions, demo, result |
| `content/projects.ts` | which case studies appear, in what order (also Next/Previous order), plus the smaller "also built" list |
| `content/professional.ts` | about, stack (with logo slugs from simpleicons.org), experience story, Lab |
| `content/personal.ts` | showreel, channels, photos (put files in `public/photos`), interests, training log, learning |

`null` fields render as dashed **"To add"** markers in development. Production builds (`.env.production`,
`NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`) hide them, and a section with no real content yet is dropped entirely —
from the page, the nav and the timeline — with the remaining sections renumbered (`content/visibility.ts`).
Fill in the data and the section appears on the next deploy.

New photos: put the original in `public/photos` (or `public/brand`), run `npm run images` to make a resized `.webp`,
and reference the `.webp` in `content/`.

## Deploy (Cloudflare, free)

The site is a fully static export (`./out`) served as Cloudflare static assets — no server code runs.
`wrangler.jsonc`, `public/_headers` (security + caching) and `public/_redirects` are already set up.

1. Push this repo to GitHub (`main` and `dev`).
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick the repo.
   - Production branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (Workers) — or, if you choose Pages, output directory `out`
   - Turn on builds for non-production branches so `dev` gets a preview URL.
3. Build variables: `NEXT_PUBLIC_SITE_URL` = your live address (e.g. the `*.workers.dev` / `*.pages.dev` URL,
   later your own domain). The build warns if it's missing. Optional for the `dev` preview:
   `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` to see the "To add" markers there.
4. Custom domain: Settings → Domains & Routes → add your domain.

From your machine instead: `npx wrangler login` once, then `npm run deploy`.

`npm run build` also runs `scripts/flatten-rsc.mjs`, which works around a Next 16 static-export quirk (prefetch
files written as folders but requested as flat names). Don't remove it or client-side navigation prefetches 404.

## Stack

Next.js 16 App Router · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion (mode cut, playhead, pill,
monitor) · CSS + one IntersectionObserver for scroll reveals · lucide-react. No WebGL, no smooth-scroll
library, no preloader.
