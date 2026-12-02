import { chapter } from "@/content/visibility";
import type { Mode } from "@/content/site";
import { projects } from "@/content/projects";
import type { Clip } from "./HeroTimeline";

/**
 * Lay labels out as clips with small gaps, lengths weighted by label length so text fits.
 * With fewer than `minSlots` clips the track isn't stretched to fill — clips keep a natural width.
 */
function layout(items: { label: string; href: string }[], gap = 0.008, minSlots = 6): Clip[] {
  const weights = items.map((i) => Math.max(8, i.label.length));
  const sum = weights.reduce((a, b) => a + b, 0);
  const fill = Math.min(1, items.length / minSlots);
  const free = (1 - gap * (items.length + 1)) * fill;
  let x = gap;
  return items.map((it, i) => {
    const length = (weights[i] / sum) * free;
    const clip = { ...it, start: x, length };
    x += length + gap;
    return clip;
  });
}

const short: Record<string, string> = {
  "enterprise-knowledge-search": "Enterprise Search",
  "ai-mail-automation": "Mail AI",
  "slot-booking-workflow": "Slot Booking · n8n",
  "proposal-scoring": "Scoring",
  "attendance-management-system": "AMS · .NET",
  "hr-recruitment-portal": "HR Portal",
  "okr-management-mvp": "OKR",
};

export const heroTracks: Record<Mode, Clip[]> = {
  pro: layout(projects.filter((p) => p.featured).map((p) => ({ label: short[p.slug] ?? p.title, href: `/work/${p.slug}` }))),
  personal: layout(
    [
    { label: "Edit", href: "/personal#showreel" },
    { label: "Content", href: "/personal#content" },
    { label: "Photography", href: "/personal#photography" },
    { label: "Interests", href: "/personal#interests" },
    { label: "Training", href: "/personal#training" },
    { label: "Learning", href: "/personal#learning" },
    ].filter((c) => chapter("personal", c.href.split("#")[1]) > 0),
  ),
};
