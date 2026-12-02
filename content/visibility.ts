/**
 * Which sections exist on each track. With placeholders off (production: .env.production), a section with
 * no real content is dropped entirely — from the page, the header nav, the menu and the timeline ruler —
 * and the remaining sections renumber themselves. Add content in content/*.ts and the section reappears.
 */
import { sections, type Mode } from "./site";
import { lab } from "./professional";
import { channels, learning, photos, showreel, trainingLog } from "./personal";

export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

const has: Record<string, boolean> = {
  lab: lab.some((l) => l.note),
  showreel: !!showreel.src,
  content: channels.some((c) => c.href),
  photography: photos.some((p) => p.src),
  training: trainingLog.some((e) => e.title),
  learning: learning.some((l) => l.title),
};

const isVisible = (id: string) => showPlaceholders || has[id] !== false;

export const visibleSections: Record<Mode, { id: string; label: string }[]> = {
  pro: sections.pro.filter((s) => isVisible(s.id)),
  personal: sections.personal.filter((s) => isVisible(s.id)),
};

/** 1-based chapter number of a section on its track (0 = hidden). */
export const chapter = (mode: Mode, id: string) => visibleSections[mode].findIndex((s) => s.id === id) + 1;
