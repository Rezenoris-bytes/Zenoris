# 01 · Design research — award-level portfolios (Nov 2026)

Method: every site below was opened live in a browser on 30 Nov 2026 and inspected with a script that read
computed typography, body colours, page height, media counts, transfer size, load time, the animation/scroll
libraries present on `window`, and whether the CSS contains a `prefers-reduced-motion` query. Observations about
interaction come from using the page. No assets were copied; numbers are from one load on a ~700px-wide pane, so
treat timings as indicative, not benchmarks.

Sources scanned: Awwwards (Portfolio category, current nominees list), Godly (now redirects to recent.design — a
feed of UI fragments, useful for micro-interaction ideas, not whole sites), Minimal Gallery (portfolio category URL
returned 404 at the time), plus long-standing references that the community still cites.

## 1. Site-by-site notes

| # | Site | Role | Type / colour | Stack signals | Weight / load |
|---|------|------|---------------|---------------|---------------|
| 1 | andrewreff.com | Product designer (AI UX) | DM Mono + Söhne + Big Shoulders Display; turf green `#0F7B3F` / cream `#F4EFE1` | 9 canvases, reduced-motion CSS ✔ | 1.3 MB, 4.2 s |
| 2 | nathantrost.com | UX designer | Trade Gothic Next (+Condensed); paper `#F2F0E8` / black | Webflow + GSAP, RGB-glitch intro | 1.7 MB, 8.3 s |
| 3 | revaprasetya.com | Web / brand designer | Bricolage Grotesque + IBM Plex Mono; white / blue `#144372` | Lenis + Three, 12 canvases, 6 videos | 1.0 MB, 2.3 s |
| 4 | tubaozkan.com | Product designer | Manrope only; ice `#EFF6FB` / cobalt `#0040A1` | Three, single-screen | 0.5 MB, 1.4 s |
| 5 | amoscimpean.com | Independent studio | STK Bureau Sans + Serif; black | Framer, Lenis, 44 videos | 0.7 MB first, 25k px tall |
| 6 | diegogomes.nl | Creative / AI designer | Satoshi + JetBrains Mono; aubergine `#0C0815` | Lenis, 8 canvases, sound | 3.0 MB, 2.6 s |
| 7 | mayprosperi.com | Ceramicist | PP Palma (one family); natural photography | Lenis, no reduced-motion CSS | 2.4 MB, 3.3 s |
| 8 | patricktischendorf.de | Webflow developer | Artific; `#F7F7F7` / `#212121` | Webflow + GSAP + Lenis, full-screen preloader | 2.1 s |
| 9 | rmoon.me | Designer (Nuxt/Vite/Bolt work) | Helvetica Neue + Geist + Geist Mono; near-black `#0B0B0B` | Canvas dither moon, 18 videos | 0.9 MB, 2.1 s |
| 10 | ranit.in | Founder | VT323 + Press Start 2P; midnight `#0B0B26` | Three, pixel-art loader | 0.3 MB, 3.3 s |
| 11 | brittanychiang.com | Engineer | Inter; slate `#0F172A` / `#94A3B8` | Next.js, no motion libs | 1.3 MB, 2.4 s |
| 12 | rauno.me | Interaction designer | Custom "X" grotesk; `#EDEDED` | Next.js, no libs, 234 KB | 1.1 s |
| 13 | dennissnellenberg.com | Freelance designer-developer | Custom "Dennis Sans"; charcoal `#1C1D20` | GSAP, multi-language "Hello" preloader | 0.3 MB, 2.4 s |
| 14 | joshwcomeau.com | Educator / engineer | Wotfard; dark | Next.js, sound + whimsy | 0.5 MB, 1.1 s |
| 15 | bruno-simon.com | Creative developer | Nunito + Amatic SC | WebGL world in one canvas, empty DOM | 1.8 MB, 6.3 s |
| 16 | olivierlarose.com | Design engineer | PP Editorial New + PP Supply Mono + PP Mondwest + Neue Montreal; `#121212` | Lenis, 44 KB first load | 2.1 s |
| 17 | (feed) recent.design ← godly | UI fragments | — | — | — |

### Observations, strengths, weaknesses

1. **Andy Reff** — the whole site is one metaphor (golf): nav items are "The first tee", "The front nine", "Ask the
   caddie"; the hero is a hole you play. *Strength:* unforgettable, the metaphor carries the career story.
   *Weakness:* 16k px of page and a 4 s load to get to the CV; the joke must be learned before the content reads.
   **Takeaway:** a personal metaphor beats generic sections — if it maps to something the person really does.
2. **Nathan Trost** — RGB-split glitch intro over a calm paper/condensed-grotesk body. *Strength:* calm editorial body.
   *Weakness:* 8 s load and an intro that blocks reading; mobile is the same heavy intro.
3. **Reva Prasetya** — pixel spinner preloader, then a 140 px name in Bricolage. *Strength:* one bold type move,
   lots of white. *Weakness:* 12 canvases for decoration.
4. **Tuba Ozkan** — a single screen; a 2D/3D toggle swaps the same content between a list and an isometric object.
   **Most relevant to us:** proof that one toggle can re-present the *same person* two ways without a second site.
   *Weakness:* the 3D state hides content behind hover.
5. **Amos Cimpean** — Framer + Lenis, 44 autoplay videos, a "Moodboard" page. *Strength:* gives the personal taste
   its own page. *Weakness:* black-on-black first paint (body colour equals background before media loads).
6. **Diego Gomes** — "Sound on / Skip intro", a silhouette with type inside. Duplicated letters in link text for
   roll-over animations (`WWoorrkk`) — screen readers read the doubled text: an accessibility anti-pattern to avoid.
7. **May Prósperi** — one serif family, huge name, a real photograph of the maker at work. *Strength:* the most human
   of the set — the person is in the picture. *Weakness:* no reduced-motion handling.
8. **Patrick Tischendorf** — full-screen preloader on a dark slab before a light site (flash of the wrong theme).
9. **rmoon.me** — dithered canvas moon, Geist + Geist Mono, a work list as plain rows of client names (Nx, Vite,
   Nuxt, Bolt). *Strength:* restraint; the list *is* the credential. 18 videos lazy-loaded.
10. **Ranit** — "Player 1" pixel game, "no clicks, no buttons, just scroll". *Strength:* playful. *Weakness:* content
    behind a 0 % loader; VT323 everywhere hurts reading.
11. **Brittany Chiang** — the canonical developer portfolio: sticky left column (name, nav, socials), scrolling right
    column, cursor spotlight gradient. *Strength:* fast, scannable, accessible. *Weakness:* copied so widely it now
    reads as a template.
12. **Rauno** — sentence-as-hero ("… is an Estonian interaction designer working with Vercel"), 234 KB, no libraries.
    *Strength:* craft shows in details (rulers, crosshair) rather than effects.
13. **Dennis Snellenberg** — "Hello" cycling through languages as a loader, magnetic buttons, curved section edges.
    Widely imitated; the loader runs on every visit.
14. **Josh Comeau** — whimsy with purpose: sound effects and springs, all respecting reduced motion.
15. **Bruno Simon** — the whole portfolio is a driveable 3D world. Iconic, but the DOM is empty (no text for search or
    screen readers) and 6 s to interactive. A one-off; imitation looks derivative.
16. **Olivier Larose** — four type families, editorial serif + mono, 44 KB first load; small blessings/symbols (☼ ⚗)
    as personality. Lenis smooth scroll.

## 2. Pattern analysis

### 2.1 Common across award-level sites
- One **display move** per page (giant name, sentence hero, or a single object) and quiet everything else.
- **Mono as a secondary voice** (DM Mono, Plex Mono, JetBrains, Geist Mono, Supply Mono) for metadata: dates, indexes,
  coordinates. 9 of 16 sites.
- **Paper, not white** backgrounds (`#F2F0E8`, `#F4EFE1`, `#EDEDED`, `#F7F7F7`) or deep tinted darks
  (`#0C0815`, `#0B0B26`, `#121212`) rather than pure black/white.
- **Lenis** (7/16) and **GSAP** (3/16) are the dominant motion tools; most Next.js sites used neither.
- A **metaphor or system** that organises the site (golf course, game, moodboard, 2D/3D).

### 2.2 Overused — reads as "template" in 2026
- Sticky-left/scrolling-right dev layout with cursor spotlight (Brittany-style clones).
- Full-screen preloaders that run on every visit (Dennis, Patrick, Ranit, Reva).
- Duplicated-letter roll-over links; custom cursor dots that hide the real cursor.
- Gradient mesh + glass cards + bento grid of tech logos; floating 3D blob in the hero.
- "Hi, I'm X 👋 — a passionate full-stack developer".

### 2.3 Distinctive interaction patterns worth learning from
- **Mode toggle that re-presents the same content** (Tuba's 2D/3D).
- **Site-wide metaphor in the navigation labels** (Andy Reff).
- **Lists as credentials** (rmoon) — rows, not cards.
- **Instrument details** — rulers, crosshairs, coordinates (Rauno).
- **Sound as opt-in**, announced up front (Diego, Josh).

### 2.4 Emerging 2026 signals
- Dithered / pixel textures over WebGL gloss (rmoon, Reva, Ranit).
- AI-adjacent people presenting *process* (pipelines, "from mockups to merged PRs") rather than finished shots.
- Mono + serif + grotesk trios; condensed display faces returning.
- Lighter pages: the most-admired engineering sites ship < 300 KB (Rauno, Dennis, Olivier).

### 2.5 Techniques that help storytelling
- Masked line-by-line headline reveals tied to the section entering view.
- Scroll-linked progress that *means* something (a chapter marker, a timeline) rather than a decorative bar.
- Hover previews that show the work next to the list instead of opening a modal.

### 2.6 Techniques that hurt performance or usability
- Blocking intros/preloaders (Nathan 8 s, Bruno 6 s); entire site inside a canvas (no text for SEO/a11y).
- Dozens of autoplay videos without poster-first loading.
- Scroll-jacking (horizontal hijack, pinned sections that trap the wheel).
- Black-on-black first paint; theme flash from preloader slab.
- Missing reduced-motion handling (May, Dennis, Olivier, Rauno — 4 of 16).

## 3. Comparison matrix

Score 1–5 (5 = strong). "Fit" = how well the idea suits a full-stack + AI engineer who also edits video and shoots photos.

| Site | Originality | Type craft | Motion purpose | Perf | A11y signals | Mobile | Fit for us | What we take | What we avoid |
|------|:-:|:-:|:-:|:-:|:-:|:-:|:-:|---|---|
| Andy Reff | 5 | 4 | 4 | 2 | 4 | 3 | 5 | One honest metaphor across nav + hero | Length; metaphor before content |
| Nathan Trost | 3 | 4 | 2 | 1 | 4 | 2 | 2 | Paper + condensed grotesk calm | Glitch intro, 8 s load |
| Reva Prasetya | 3 | 4 | 3 | 3 | 4 | 4 | 3 | One giant name move | Decorative canvases |
| Tuba Ozkan | 4 | 3 | 4 | 5 | 4 | 4 | **5** | Same-person, two presentations toggle | Content hidden behind hover |
| Amos Cimpean | 3 | 5 | 3 | 3 | 3 | 3 | 4 | A page for taste (moodboard) | Black first paint, 44 videos |
| Diego Gomes | 4 | 3 | 3 | 2 | 2 | 3 | 3 | Opt-in sound announced up front | Doubled-letter link text |
| May Prósperi | 3 | 4 | 3 | 3 | 2 | 4 | 4 | The person in the photo, real craft | No reduced motion |
| Patrick Tischendorf | 2 | 3 | 2 | 3 | 4 | 3 | 2 | — | Preloader slab, theme flash |
| rmoon.me | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Work list as rows; Geist + Mono | — |
| Ranit | 4 | 2 | 3 | 4 | 3 | 3 | 2 | Playfulness | Pixel font for body; 0 % loader |
| Brittany Chiang | 2 (now) | 4 | 3 | 4 | 5 | 5 | 3 | Scannability, a11y bar | The cloned layout itself |
| Rauno | 5 | 5 | 5 | 5 | 3 | 4 | 4 | Instrument details; sentence hero | — |
| Dennis Snellenberg | 3 (now) | 4 | 4 | 4 | 3 | 4 | 3 | Magnetic buttons (sparingly) | Loader every visit |
| Josh Comeau | 4 | 4 | 5 | 5 | 5 | 5 | 3 | Whimsy that respects reduced motion | — |
| Bruno Simon | 5 | 3 | 4 | 1 | 1 | 2 | 1 | — (one-off; copying it is derivative) | Canvas-only DOM |
| Olivier Larose | 4 | 5 | 4 | 5 | 3 | 4 | 4 | Serif + mono editorial voice, tiny pages | — |

## 4. What this means for Vignesh's site

1. **Find a metaphor in the real person.** Vignesh builds AI pipelines *and* edits video. Both are timelines: a
   pipeline is stages in order; an edit is clips on tracks. → The **non-linear editor timeline** is the honest
   metaphor (explored in 02).
2. **Same person, two tracks** — borrow Tuba's lesson: Professional and Personal are two tracks of one timeline, not
   two websites.
3. **Light page budget**: no WebGL, no preloader, no smooth-scroll library. Target < 250 KB JS, LCP < 2 s.
4. **Rows over cards**; mono metadata; one display move per page.
5. **Reduced motion and real text everywhere** — no doubled letters, no hidden cursor, no canvas-only content.
