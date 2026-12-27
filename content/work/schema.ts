/**
 * One case study = one JSON file in content/work/. The /work/[slug] template renders any of them,
 * in this order: Header → Problem → POC goal → How it works → How I built it → Demo → Result → Next/Prev.
 *
 * Rules
 * - `null` (or an empty list) means "not written yet": shown as a "To add" marker in development,
 *   hidden in production. Never fill a field with a guess.
 * - Confidential client work: anonymise names (`client`), blur or mock data in screenshots, and set
 *   `confidential` so the page says so.
 */
export type PipelineNode = { label: string; kind: "input" | "process" | "store" | "model" | "output" };

export type CaseStudy = {
  slug: string;
  title: string;
  /** One line: what it does / what it changed. Used in lists and the page header. */
  summary: string;
  role: string | null;
  timeline: string | null;
  /** Where it was built — company, or "Freelance". */
  context: string;
  client?: string | null;
  confidential?: boolean;
  stack: string[];
  links: { demo: string | null; github: string | null; video: string | null };

  /** Optional moving visual under the header: tangled lines that straighten into these results. */
  lines?: { title: string[]; results: string[] };

  problem: { who: string | null; before: string | null };
  goal: { prove: string | null; constraints: string[] };
  architecture: {
    /** Ordered stages, drawn as the flow diagram. */
    pipeline: PipelineNode[];
    modules: { name: string; text: string }[];
  };
  build: {
    decisions: { title: string; why: string }[];
    hardProblems: { problem: string; solution: string }[];
    snippets: { title: string; lang: string; code: string; note?: string }[];
  };
  demo: {
    /** YouTube/Vimeo embed URL or /public path to an mp4, 60–90 s of the main flow. */
    video: string | null;
    /** 3–5 annotated screenshots in /public/work/<slug>/ */
    screenshots: { src: string; alt: string; caption: string }[];
  };
  result: {
    worked: string | null;
    numbers: { value: string; label: string }[];
    change: string | null;
    /** e.g. "POC", "Production", "POC → Production" */
    status: string | null;
  };
};
