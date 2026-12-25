/**
 * Projects index. Each in-depth case study lives in its own JSON file in content/work/ (see schema.ts);
 * add a project by writing a new JSON file and listing it here — no new page needed.
 * The order of `projects` is the order on the site and the Next/Previous order on case-study pages.
 */
import type { CaseStudy, PipelineNode } from "./work/schema";
import buttah from "./work/buttah.json";
import enterpriseSearch from "./work/enterprise-knowledge-search.json";
import mailAutomation from "./work/ai-mail-automation.json";
import slotBooking from "./work/slot-booking-workflow.json";
import attendance from "./work/attendance-management-system.json";
import hrPortal from "./work/hr-recruitment-portal.json";

export type { CaseStudy, PipelineNode };

export const projects = [buttah, enterpriseSearch, mailAutomation, slotBooking, attendance, hrPortal] as CaseStudy[];

/** Smaller credits shown as a compact list under the case studies (no page of their own). */
export const moreWork: { title: string; note: string; context: string }[] = [
  { title: "AI proposal scoring", note: "Replaced a manual step in proposal generation with a single automated pass", context: "Macincode · 2025–26" },
  { title: "OKR management MVP", note: "Objectives, key results and progress tracking in Next.js + TypeScript", context: "Project" },
  { title: "Laser Experts e-commerce & blog", note: "E-commerce site and blog pages", context: "Metaspede · 2026" },
  { title: "Two client websites + CMS panels", note: "Next.js with custom CMS administration", context: "Metaspede · 2026" },
  { title: "Monster Foods UI", note: "Vue.js UI build and QA sign-off across releases", context: "Macincode · 2025–26" },
  { title: "CRM dashboard", note: "React dashboard with app-specific workflows", context: "StartNet · 2024–25" },
  { title: "3 freelance client sites", note: "Requirements → deployment, SEO-ready, all shipped on schedule", context: "Freelance" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
