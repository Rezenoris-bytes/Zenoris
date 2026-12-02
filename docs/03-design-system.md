# 03 · Design system, motion spec & wireframes — "Two Tracks"

All tokens live in `app/globals.css` as CSS custom properties and are exposed to Tailwind v4 via `@theme inline`.
Mode (`data-mode="pro|personal"`) and theme (`data-theme="light|dark"`) are attributes on `<html>`; every colour token is
re-mapped by those two attributes, so components never branch on mode for colour.

## 1. Colour tokens

Brand anchors kept from the existing direction: navy `#0D2B6B`, warm off-white `#F8F8F5`, white `#FFFFFF`, charcoal
`#17191F`. Refinement: add one signal colour (tally red) and one personal-track colour (film amber), and lift navy
for dark mode so it passes contrast.

| Token | Pro · light | Personal · light | Pro · dark | Personal · dark | Use |
|---|---|---|---|---|---|
| `--paper` | `#F8F8F5` | `#F3EEE4` | `#101217` | `#14120F` | page background |
| `--surface` | `#FFFFFF` | `#FBF8F2` | `#17191F` | `#1C1915` | raised panels, monitor |
| `--ink` | `#17191F` | `#1E1B17` | `#ECEAE4` | `#EFE8DC` | body text |
| `--ink-2` | `#4A4F5C` | `#5C554B` | `#A5A9B4` | `#B5AC9D` | secondary text (≥4.5:1) |
| `--line` | `#17191F1F` | `#1E1B171F` | `#FFFFFF1A` | `#FFFFFF1A` | hairlines |
| `--brand` | `#0D2B6B` | `#8A5410` | `#9DB4FF` | `#E3A857` | headings accent, links |
| `--clip` | `#0D2B6B` | `#C9822B` | `#3B5BB5` | `#C9822B` | timeline clips (non-text) |
| `--tally` | `#E8432E` | `#E8432E` | `#FF5A45` | `#FF5A45` | playhead, live dot (non-text, ≥3:1) |

Contrast checks (WCAG 2.2): ink/paper ≥ 14:1 in all four; ink-2/paper ≥ 5.3:1; brand text on paper ≥ 7:1 (pro light),
5.6:1 (personal light, `#8A5410`), ≥ 8:1 dark. Tally and clip colours are never used for body text.

## 2. Typography

Families: **Geist** (display + UI, variable, 540 at display sizes), **Newsreader** italic (accent — variable weight 460 + optical size 72, set 1.06em so its x-height and stroke match Geist; replaced Instrument Serif, whose single hairline weight looked spindly next to the sans), **Geist Mono** (metadata). Display + h1 use `text-wrap: balance`.
Fluid scale with `clamp()`; line-heights tighten as size grows.

| Token | Size (min → max) | LH | Tracking | Use |
|---|---|---|---|---|
| `display` | 44 → 112px | 0.95 | -0.045em | hero sentence |
| `h1` | 36 → 72px | 1.0 | -0.035em | section titles |
| `h2` | 26 → 40px | 1.1 | -0.025em | case study headings |
| `h3` | 20 → 24px | 1.25 | -0.01em | row titles |
| `body-lg` | 18 → 21px | 1.55 | 0 | intro paragraphs |
| `body` | 16 → 17px | 1.6 | 0 | default |
| `meta` | 12 → 13px | 1.4 | 0.04em, uppercase | mono timecodes, tags |

Serif accent rule: max **one italic phrase per headline**, never in body text.

## 3. Space, grid, breakpoints, radius

- Space scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Section padding `clamp(96px, 14vw, 176px)` block.
- Grid: 12 columns, gutter 24px (16px mobile), max 1320px, side padding `clamp(16px, 4vw, 48px)`.
- Track gutter: sections reserve columns 1–2 (desktop) for the timecode header; on mobile it stacks above the title.
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Designed mobile-first; the timeline ruler hides < 768px and the
  monitor becomes inline under each project row < 1024px.
- Radius: `0` for frames and clips (film/NLE are square), `2px` for clips' inner bars, `999px` only for the mode switch
  pill and tag chips. Borders are 1px hairlines (`--line`).

## 4. Components & states

- **ModeSwitch** — pill with two segments `V1 Professional` / `V2 Personal`; active segment has a sliding fill
  (`layoutId`) and a tally dot. States: rest, hover (segment ink → brand), focus-visible (2px outline `--ink`, 3px offset),
  pressed (scale .97), disabled during transition. Role `radiogroup` semantics via links with `aria-current="page"`.
- **ThemeToggle** — icon button (sun/moon), `aria-pressed`, label "Dark theme".
- **Buttons** — primary (ink fill, paper text), ghost (hairline). Hover: fill wipes in from left (clip-path, 240 ms);
  focus-visible outline; active scale .98.
- **Nav** — top bar: monogram "VM" + timecode readout, section links (desktop), ModeSwitch, ThemeToggle, menu button
  (mobile). On scroll down past 120px the bar compacts (height 64 → 52) and gains a hairline; it never hides (no
  hunting for nav on mobile).
- **Mobile menu** — full-height sheet; links stagger in; Esc closes; focus trapped; body scroll locked.
- **TimelineRuler** — fixed bottom, 40px; ticks + chapter markers; playhead = scroll progress; markers are buttons that
  scroll to sections.
- **ClipRow** (project) — index, title, year, stack tags; hover/focus extends a clip bar under the row.
- **Monitor** — sticky 16:10 panel showing the active project's pipeline diagram.
- **Frame** (photo/video placeholder) — square-cornered, frame number + "PLACEHOLDER" slate.

## 5. Motion tokens

| Token | Value | Notes |
|---|---|---|
| `dur-xs` | 120 ms | colour/opacity feedback |
| `dur-s` | 240 ms | hover wipes, toggles |
| `dur-m` | 450 ms | reveals |
| `dur-l` | 700 ms | headline lines, mode cut |
| `ease-out` | `cubic-bezier(.16,1,.3,1)` | entrances ("clip drops in") |
| `ease-in-out` | `cubic-bezier(.65,0,.35,1)` | the cut wipe |
| `stagger` | 60 ms lines / 40 ms list items | max 8 items staggered, rest appear together |
| `distance` | 12–24px, horizontal-first | clips move left → right like time |

### Required motion experiences

| # | Experience | Trigger | Spec | Reduced motion |
|---|---|---|---|---|
| 1 | Hero entrance | first paint | headline lines unmask (y 100% → 0, 700 ms, stagger 60); timeline clips drop in (clip-path inset-right 100% → 0, 450 ms, stagger 40); playhead sweeps 0 → 62% over 1.2 s; timecode counts | text shown immediately, playhead static at 62% |
| 2 | Typography reveals | section enters 20% | per-line mask slide 700 ms out-expo | opacity 0 → 1, 120 ms |
| 3 | Section transitions | in view | timecode header ticks to value, hairline draws left→right 450 ms | instant |
| 4 | Scroll storytelling | scroll | ruler playhead = progress; active chapter marker highlights; About paragraph words brighten from ink-2 to ink as you read (scroll-linked) | no brightening, full ink |
| 5 | Interactive showcase | hover/focus row | clip bar extends 0 → 100% (450 ms); monitor cross-fades diagram (240 ms) and draws its edges (stroke-dashoffset, 700 ms) | instant swap |
| 6 | Hover states | hover | buttons: clip-path fill wipe; links: underline scales from left 240 ms; frames: slate lifts 4px | colour change only |
| 7 | Mode transition | click/`P` | full-screen panel wipes in L→R (450 ms in-out), playhead line leads it, route changes under cover, panel wipes out L→R; html `data-mode` flips at mid-point so colours swap unseen | 150 ms cross-fade |
| 8 | Nav interactions | scroll/menu | bar compacts 240 ms; mobile sheet slides from top 450 ms, links stagger 40 ms | fade |
| 9 | Page transitions | route change | `template.tsx` fades content up 8px, 450 ms | fade 120 ms |
| 10 | Loading states | image/video load | frames show the slate + animated scan line until media `onLoad`; route `loading.tsx` shows a ticking timecode | static slate |

No preloader, no scroll-jacking, no smooth-scroll library, no WebGL.

### Library decisions
- **Framer Motion** (already a dependency): springs, `layoutId` pill, `whileInView`, `useScroll`. It covers every row
  above, so **GSAP is not added** (no timeline that Motion can't express) and **Lenis is not added** (native scroll keeps
  keyboard/anchor/find-in-page behaviour). **Three.js not added** — nothing here needs 3D.
- **lucide-react** for icons. **shadcn/ui not added**: the few controls are bespoke and tiny; pulling Radix for one
  dialog isn't worth it (focus trap is ~30 lines).

## 6. Wireframes

### Professional home (desktop)
```
┌ VM  00:00:12:08 ─────────── Work  Lab  Experience  Contact   [V1 Professional|V2 Personal]  ☾ ┐
│                                                                                              │
│  V1 · PROFESSIONAL                                                         SALEM, IN · IST    │
│  Vignesh M builds  AI systems  that do real work —                                           │
│  RAG search, mail automation, n8n workflows, and the Next.js apps around them.               │
│                                                                                              │
│  ┌ ruler 00:00 ─────|──────────|──────────|──────────|────── ┐                               │
│  │ V1 ▕██ RAG Search ██▏▕█ Mail AI █▏▕██ Next.js CMS ██▏▕ n8n ▏│ ← solid navy clips          │
│  │ V2 ▕░ Edit ░▏▕░░ Photo ░░▏▕░ Train ░▏  ← ghosted, "Solo V2 →" │                          │
│  └──────────────────────────▲ playhead (tally) ─────────────────┘                            │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ 01      About             paragraph that brightens as you read             │ facts list      │
│ 00:12                                                                                        │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ 02      Toolkit           track list: Frontend ▕████▏ Backend ▕███▏ AI ▕████▏ …              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ 03      Selected work     ┌ rows ────────────────────┐  ┌ MONITOR (sticky) ───────────┐       │
│                           │ 01 Enterprise Search  ▸  │  │  ingest → chunk → embed →   │       │
│                           │ 02 Mail Automation       │  │  graph + vector → LLM       │       │
│                           │ 03 Slot Booking (n8n)    │  └─────────────────────────────┘       │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ 04  Experience (EDL: in–out | company | role | notes)   05 Lab   06 Contact                  │
└──[ruler: |01 |02 |03 ▲|04 |05 |06 ]─────────────────────────────────────────────────────────┘
```

### Personal home (mobile)
```
┌ VM          [V1|V2●]  ☰ ┐
│ V2 · PERSONAL           │
│ Off the clock, I        │
│ *cut, shoot & train*.   │
│ ┌ PROGRAMME MONITOR ──┐ │
│ │  SHOWREEL — slate   │ │
│ └─────────────────────┘ │
│ 01 Showreel             │
│ 02 Content  (rows)      │
│ 03 Photography          │
│  ┌──┐┌──┐  contact     │
│  └──┘└──┘  sheet 2-col  │
│ 04 Interests            │
│ 05 Training log         │
│ 06 Learning             │
└─────────────────────────┘
```

### Project case study
```
← Back to work          03 / 07
[ title  ]  role · year · stack chips
Monitor (large pipeline diagram)
Problem | What I built | Stack | Outcome (only résumé facts) | "Details to add" placeholder
Next project →
```
