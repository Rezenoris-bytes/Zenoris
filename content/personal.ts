/**
 * Personal track. The brief says Vignesh does video editing, content creation, photography, fitness and
 * continuous self-improvement — those *topics* are real. Everything specific (reel, channels, photos, training
 * numbers, books) is unknown, so it ships as `null` / placeholder entries. Replace them; don't invent them.
 */

export const personalIntro = {
  headline: { before: "Off the clock, I", accent: "cut, shoot & train", after: "." },
  body: null as string | null, // a few sentences in his own voice
};

export const showreel = {
  /** A YouTube/Vimeo embed URL or a /public mp4. */
  src: null as string | null,
  poster: null as string | null,
  title: "Showreel",
  tools: null as string[] | null, // e.g. ["Premiere Pro", "DaVinci Resolve"] — fill in
};

export type Channel = { platform: string; handle: string | null; href: string | null; what: string | null };

export const channels: Channel[] = [
  { platform: "YouTube", handle: null, href: null, what: null },
  { platform: "Instagram", handle: null, href: null, what: null },
];

export type Photo = { src: string | null; alt: string; ratio: "3/2" | "2/3" | "4/5" | "1/1" | "16/9"; caption: string | null };

/** 9 frames. Replace `src` with files in /public/photos and write real alt text. */
export const photos: Photo[] = [
  { src: null, alt: "", ratio: "3/2", caption: null },
  { src: null, alt: "", ratio: "2/3", caption: null },
  { src: null, alt: "", ratio: "4/5", caption: null },
  { src: null, alt: "", ratio: "16/9", caption: null },
  { src: null, alt: "", ratio: "1/1", caption: null },
  { src: null, alt: "", ratio: "2/3", caption: null },
  { src: null, alt: "", ratio: "3/2", caption: null },
  { src: null, alt: "", ratio: "4/5", caption: null },
  { src: null, alt: "", ratio: "3/2", caption: null },
];

/** Topics from the brief. `note` is his own words — empty until written. */
export const interests: { title: string; note: string | null }[] = [
  { title: "Video editing", note: null },
  { title: "Content creation", note: null },
  { title: "Photography", note: null },
  { title: "Fitness", note: null },
  { title: "Lifestyle", note: null },
  { title: "Self-improvement", note: null },
  // from his character sheet's "likes"
  { title: "Anime", note: null },
  { title: "Music", note: null },
  { title: "Good food", note: null },
];

export type LogEntry = { date: string | null; title: string | null; note: string | null };

/** Training log — a template. Add real entries (date, session, note). No numbers are invented here. */
export const trainingLog: LogEntry[] = [
  { date: null, title: null, note: null },
  { date: null, title: null, note: null },
  { date: null, title: null, note: null },
];

export const learning: { title: string | null; kind: string; status: string | null }[] = [
  { title: null, kind: "Course", status: null },
  { title: null, kind: "Book", status: null },
  { title: null, kind: "Experiment", status: null },
];
