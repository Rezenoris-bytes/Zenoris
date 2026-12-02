# 04 · Validation report — performance, accessibility, features, open issues

Build: Next.js 16.3.0 (Turbopack), React 19.2, Tailwind v4, Framer Motion 13, lucide-react. `next build` clean,
`eslint .` clean, TypeScript strict clean. All 15 routes prerender as static HTML (no server needed at runtime).

## 1. Lighthouse (production build, `next start`, Lighthouse 12.6.1)

Reports: `docs/lighthouse/*.report.html`. Measured on the dev machine while other apps were running — Lighthouse's
CPU benchmark index swung between ~850 and ~1150 across runs, so mobile Performance varies ±10 points run to run.

| Page | Mode | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|:-:|:-:|:-:|:-:|---|---|---|
| `/` | mobile (4× CPU, slow 4G) | 77 | **100** | **100** | **100** | 3.4 s | 0 | 600 ms |
| `/personal` | mobile | 69 | **100** | **100** | **100** | 3.2 s | 0.001 | 1,260 ms |
| `/work/ai-mail-automation` | mobile | 78 | **100** | **100** | **100** | 3.0 s | 0 | 650 ms |
| `/` | desktop | **98** | **100** | **100** | **100** | 0.7 s | 0.001 | 100 ms |
| `/personal` | desktop | 84 | **100** | **100** | **100** | 0.7 s | 0 | 360 ms |
| `/work/ai-mail-automation` | desktop | **100** | **100** | **100** | **100** | 0.7 s | 0 | 20 ms |

First load JS ≈ 219 KB transferred (React + Next runtime + Framer Motion); fonts 3 families ≈ 80 KB.

### What was fixed during validation
| Found | Fix |
|---|---|
| Unlayered `a { color: inherit }` overrode every Tailwind text utility on links (active mode label invisible) | Base rules moved into `@layer base` |
| Hero headline and whole pages started at opacity 0 until hydration (bad LCP, blank without JS) | Hero lines, page transition and hero clips moved to CSS keyframes; reveals hidden only under `html.js` |
| ~40 Motion components + 72 per-word Motion values hydrating → TBT 600–1,500 ms | One `IntersectionObserver` + CSS transitions; word brightening driven by one CSS variable |
| Scroll-brightened words at 0.28 opacity failed contrast | Words now mix between two tokens that both pass AA (`ink-2` ↔ `ink`) |
| Accessible names didn't contain visible text (monogram, "Solo V2") | Names rewritten to include the visible label |
| Mono labels at 10–11 px (Lighthouse legibility) | Raised to 12 px |
| Full-viewport grain layer composited even when invisible (1.3 s render task) | Grain only exists on the Personal track |
| Mojibake (`Â·`) after a PowerShell rewrite | File re-encoded as UTF-8 |

## 2. Manual checks (in the in-app browser against the production build)

| Check | Result |
|---|---|
| Desktop 1440 / 1280, tablet-width pane, mobile 375 | ✔ layouts hold; no horizontal page scroll at 375 (timeline scrolls inside its own box) |
| Light + dark themes, Professional + Personal (4 palettes) | ✔ no flash: theme + mode resolved by an inline script before first paint |
| Mode switch (header pill, hero "Solo V2" track, mobile menu) | ✔ cut overlay → colour swap → route → scroll top → focus to `<main>`; works as plain links without JS |
| Section links from the other mode | ✔ cut then scroll to the section |
| Timeline ruler | ✔ markers from `[data-chapter]`, playhead tracks scroll, active marker `aria-current` |
| Work list ↔ monitor | ✔ hover and keyboard focus both drive the monitor |
| Photo lightbox | ✔ native `<dialog>`: opens, ←/→ step, Esc closes, focus returns to the opener |
| Mobile menu | ✔ native `<dialog>`: focus moves in, Esc closes, links stagger |
| Keyboard | ✔ skip link, visible focus rings, every control is a link/button |
| Reduced motion | ✔ global rule makes CSS transitions/animations instant; `MotionConfig reducedMotion="user"`; hero playhead parks without sweeping |
| No JavaScript | ✔ all content visible (reveals only hide under `html.js`); mode switch degrades to links |
| SEO | ✔ per-page titles/descriptions, canonical URLs, Open Graph image (generated), `sitemap.xml`, `robots.txt`, Person JSON-LD |
| Console | ✔ no errors on any page |

Browser compatibility: uses `color-mix()`, `:has`-free CSS, `<dialog>`, `IntersectionObserver` — supported in current
Chrome, Edge, Safari 16.4+, Firefox 113+. Only Chromium was tested here; Safari/Firefox not verified on a device.

## 3. Spec revisions made during build (vs. docs/03)

- **Dark theme** re-tuned to the direction Vignesh supplied: near-black `#08090A`, surface `#0F1011`, ink `#F7F8F8`,
  ink-2 `#8A8F98`, hairlines at 6 %/14 % white, charcoal clips, light pill for the active control.
- **Keyboard shortcuts (P / T) dropped** — single-key shortcuts need an off switch under WCAG 2.1.4; the buttons remain.
- **Motion tooling:** scroll reveals are CSS + one observer instead of Framer Motion (performance). Motion is kept for
  the mode cut, the hero playhead, the switch pill, the work monitor, the ruler and the mobile menu stagger.
- **Typography refined:** accent serif changed from Instrument Serif to Newsreader italic (variable weight + optical size) so it matches the sans; display tracking loosened (-4.5% → -3.8%), weight 540, balanced wrapping; hero kicker shortened to two items.
- **Brand material added** from the files in this folder: portrait, "Build · Learn · Improve · Repeat",
  "Better than yesterday.", "Same person · different vibes · always evolving", and the likes listed on the character
  sheet (anime, music, good food).

## 4. Completed features

Professional (`/`): hero with live two-track timeline, About (portrait, scroll-read paragraph, facts), Toolkit
tracks, Selected work (7 projects) with programme monitor + "also cut" list, Experience as an edit decision list,
Lab, Contact (copy email). Case studies at `/work/[slug]` (7, statically generated) with pipeline diagrams.
Personal (`/personal`): hero, showreel monitor, content channels, photography contact sheet + lightbox, interests,
training log, learning, contact. Shared: mode cut transition, timeline ruler, compacting header, mobile menu,
theme toggle, 404 ("media offline"), OG image, sitemap, robots, icon.

All content lives in `content/*.ts`. Unknown items render as dashed "To add" markers; set
`NEXT_PUBLIC_SHOW_PLACEHOLDERS=false` to hide them on a public deploy.

## 5. Outstanding issues / to do

1. **Content to supply** (shown as "To add"): showreel URL + editing tools, channel links/handles, 9 photos with alt
   text, interest notes, training-log entries, learning items, Lab write-ups, LinkedIn/GitHub/Instagram/YouTube URLs,
   résumé PDF in `/public`, per-project screens/metrics (listed on each case study).
2. **Portrait is a generated image.** The brief prefers real photography — swap `site.portrait` when a photo is ready.
3. **Mobile Performance 69–78**: remaining cost is the React/Next/Motion runtime (~219 KB) under 4× CPU throttling.
   Next step if needed: lazy-load the work monitor and mobile menu, and re-measure on an idle machine / PageSpeed
   Insights after deploying.
4. **About copy** is drafted from the résumé summary — rewrite it in Vignesh's own voice.
5. **Not deployed yet.** Configured for Cloudflare (static export + wrangler.jsonc) — see README → Deploy; set `NEXT_PUBLIC_SITE_URL` there.
6. Safari / Firefox / real-device checks not done.
7. Git: `main` = production, `dev` = working branch (no remote yet).
