# 02 · Creative direction

Subject: **Vignesh M** — AI-integrated full-stack developer (React/Next.js, Python/FastAPI, .NET, RAG, n8n), Salem,
Tamil Nadu. Personal side (from the brief): video editing, content creation, photography, fitness, self-improvement.
Content rule: professional facts come only from his résumé; anything personal we don't have is a visible placeholder.

## Direction A — "Field Notes"

- **Philosophy:** the site is a working notebook. Everything is a dated entry; the person is continuously evolving, so
  the site reads like a changelog.
- **Identity:** ruled paper, margin notes, ink stamps.
- **Type:** Newsreader (serif body), Geist Mono for dates. **Colour:** off-white paper, navy ink, red margin rule.
- **Layout:** single 680px column with wide left margin for timestamps.
- **Hero:** "Entry 001 — Vignesh M builds AI systems and cuts video." typed as a log line.
- **Motion:** ink-in (opacity + slight blur), underlines drawn on scroll.
- **Interaction:** margin notes expand on hover/tap.
- **Professional:** entries tagged `build`. **Personal:** entries tagged `life`; toggle filters the log.
- **Verdict:** honest, cheap to run, great for writing. But visually quiet to the point of generic; photography and
  video have nowhere to breathe. 6/10.

## Direction B — "Two Exposures"

- **Philosophy:** the photographer's contact sheet. Professional = the *developed* print (sharp, gridded);
  Personal = the *negative* (inverted, grainy, warm).
- **Identity:** film rebates, frame numbers, sprocket holes, darkroom red.
- **Type:** Instrument Serif display + Inter. **Colour:** navy/off-white for prints; inverted charcoal/amber for negatives.
- **Layout:** contact-sheet grid of frames, frames open to full-bleed.
- **Hero:** a strip of 6 frames; frame 3 is his name.
- **Motion:** "develop" transition — content fades from negative to positive.
- **Interaction:** loupe on hover over frames.
- **Verdict:** beautiful for the personal side, but forces the engineering work into "photos of screens" — pipelines and
  APIs don't photograph. Grid-of-frames drifts toward the bento trap. 7/10.

## Direction C — "Two Tracks" (selected)

- **Philosophy:** Vignesh's two crafts share one grammar — **the timeline**. A RAG system is a pipeline of stages in
  order (ingest → chunk → embed → retrieve → generate); a video is clips on tracks in order. The site is a non-linear
  editor: **V1 is Professional, V2 is Personal.** Switching modes is *soloing a track*. Same person, same timeline,
  two tracks.
- **Identity:** timecodes (`00:00:12:08`), a red playhead, in/out brackets `[ ]`, track labels `V1 / V2`, chapter
  markers, a ruler. Instrument details over decoration (lesson from Rauno, rmoon).
- **Type system:**
  - Display & UI — **Geist** (variable, tight tracking at large sizes).
  - Editorial accent — **Instrument Serif** italic, used for a few words per headline (the "human" voice).
  - Metadata — **Geist Mono** for timecodes, indexes, stack tags.
- **Colour system:** brand navy `#0D2B6B` stays the professional ink; warm off-white `#F8F8F5` the professional paper;
  charcoal `#17191F` the dark base. Added: **tally red** `#E8432E` (the playhead / "live" signal — used only for the
  playhead, focus rings' inner dot, and the active mode marker) and, for the personal track, **film amber**
  `#C9822B` on warmer paper `#F3EEE4`. Full tokens in 03.
- **Layout strategy:** 12-col grid, 1320px max. A left "track gutter" (64px desktop) holds the section timecode,
  aligned like an NLE track header. Content rows, not cards.
- **Hero concept (Professional):** a sentence hero — "Vignesh M builds *AI systems* that do real work —
  RAG search, mail automation, n8n workflows and the Next.js apps around them." Below it a **live two-track
  timeline**: V1 holds his real stack/projects as clips, V2 holds the personal crafts as ghosted clips. The playhead
  sweeps in once on load (≤1.2 s, no blocking), the timecode counts. Hovering/focusing V2 previews "Solo V2 →
  Personal".
- **Hero concept (Personal):** the same timeline, V2 soloed: warm paper, amber, serif-led headline, a 16:9
  "programme monitor" frame for the showreel (placeholder until a reel URL is added).
- **Animation language:** *cuts, not floats.* Things enter like clips dropped on a track: a clip-path wipe from the
  left plus a 12px slide, 400–700 ms out-expo. Mode switch = a full-screen playhead sweep (the "cut").
  No parallax, no 3D, no smooth-scroll hijack.
- **Interaction concept:**
  - Scroll position drives a slim **timeline ruler** (bottom of the viewport) with chapter markers = section nav.
  - Project rows behave like clips: hover/focus extends the clip and the sticky **programme monitor** shows that
    project's *pipeline diagram* (built from the résumé's real architecture, not fake screenshots).
  - Keyboard: `P` toggles mode (when no input focused), `T` toggles theme; all are also buttons.
- **Professional experience:** Hero → About → Toolkit (stack as a track list) → Selected work (clip rows + monitor) →
  Experience (sequence of jobs as an edit decision list) → Lab (AI experiments) → Contact.
- **Personal experience:** Hero → Showreel → Content → Photography (contact-sheet grid + lightbox) → Interests →
  Training log (fitness) → Learning & experiments → Contact.
- **Why it wins:**
  1. The metaphor is **true** to both halves of him (he really does build pipelines and edit timelines) — Andy Reff's
     lesson without the joke tax.
  2. It answers the hardest brief requirement — Professional ⇄ Personal — with a mechanism that already exists in his
     tools (track solo), so the switch feels inevitable rather than bolted on.
  3. It avoids every overused pattern in research §2.2 (no bento, glass, 3D blob, preloader, cursor dot, cloned
     sticky-left layout).
  4. It is cheap to render: CSS + Framer Motion only.
- **Risk & mitigation:** metaphor overload → the timeline vocabulary is confined to labels, the ruler, the hero and the
  switch; body copy stays plain English. 9/10.

## Scorecard

| Criterion | A Field Notes | B Two Exposures | C Two Tracks |
|---|:-:|:-:|:-:|
| Rooted in the real person | 3 | 4 | **5** |
| Distinct from templates | 3 | 4 | **5** |
| Serves engineering work | 4 | 2 | **5** |
| Serves photo/video work | 2 | **5** | 4 |
| Mode switch mechanism | 3 | 4 | **5** |
| Performance cost | **5** | 3 | 4 |
| Mobile clarity | **5** | 3 | 4 |
| **Total /35** | 25 | 25 | **32** |
