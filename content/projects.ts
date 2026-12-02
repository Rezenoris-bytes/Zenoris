/**
 * Projects. Facts are taken from the résumé only. Where the résumé is silent (screens, metrics, the story),
 * `pending` lists what still needs to be written — the case-study page shows it as a placeholder.
 */
export type PipelineNode = { label: string; kind: "input" | "process" | "store" | "model" | "output" };

export type Project = {
  slug: string;
  title: string;
  short: string; // one line for the row
  context: string; // where it was built
  period: string;
  stack: string[];
  /** Ordered stages — drawn as the "monitor" diagram. Derived from the architecture the résumé describes. */
  pipeline: PipelineNode[];
  built: string[]; // what he did (résumé wording, lightly edited)
  outcome?: string; // only when the résumé states one
  pending: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "enterprise-knowledge-search",
    title: "Enterprise & Knowledge Search",
    short: "RAG + knowledge-graph search that replaced manual information lookup",
    context: "Macincode Technologies",
    period: "2025 – 2026",
    stack: ["Python", "FastAPI", "Knowledge Graph", "RAG", "Embeddings", "Vector DB"],
    pipeline: [
      { label: "Documents", kind: "input" },
      { label: "Chunking", kind: "process" },
      { label: "Embeddings", kind: "model" },
      { label: "Vector + graph", kind: "store" },
      { label: "Retrieve", kind: "process" },
      { label: "LLM answer", kind: "output" },
    ],
    built: [
      "Built AI-powered Enterprise Search and Knowledge Search from scratch.",
      "Combined RAG pipelines with knowledge-graph search to retrieve relevant enterprise information.",
      "Implemented text chunking, embeddings, vector retrieval and RAG to supply context and improve answers.",
    ],
    outcome: "Replaced manual information lookup with search.",
    pending: ["Screens or a short screen recording", "Scale: documents indexed, users", "One hard problem and how it was solved"],
    featured: true,
  },
  {
    slug: "ai-mail-automation",
    title: "AI Mail Automation",
    short: "Categorises incoming email and retrieves product info for AI-assisted replies",
    context: "Macincode Technologies · primary developer",
    period: "2025 – 2026",
    stack: ["Python", "FastAPI", "RAG", "Embeddings", "Vector DB"],
    pipeline: [
      { label: "Inbox", kind: "input" },
      { label: "Categorise", kind: "model" },
      { label: "Product index", kind: "store" },
      { label: "Retrieve", kind: "process" },
      { label: "Draft reply", kind: "output" },
    ],
    built: [
      "Built the system end-to-end as the primary developer on the feature.",
      "Email categorisation logic through to product-information retrieval.",
      "Used chunking, embeddings, vector search and RAG to automate retrieval and AI-assisted responses.",
    ],
    pending: ["Before/after of a real (anonymised) email", "Volume handled or time saved"],
    featured: true,
  },
  {
    slug: "slot-booking-workflow",
    title: "Funeral Entry & Slot Booking",
    short: "A fully automated n8n pipeline for data collection, entry and booking",
    context: "Macincode Technologies · designed & built independently",
    period: "2025 – 2026",
    stack: ["n8n", "React", "Airtable"],
    pipeline: [
      { label: "React form", kind: "input" },
      { label: "n8n workflow", kind: "process" },
      { label: "Airtable", kind: "store" },
      { label: "Slot booked", kind: "output" },
    ],
    built: [
      "Independently designed and built the Funeral Entry and Slot Booking Management workflow.",
      "Automated the whole pipeline: data collection, entry and booking.",
    ],
    pending: ["Workflow screenshot from n8n", "What the process looked like before"],
    featured: true,
  },
  {
    slug: "proposal-scoring",
    title: "AI Proposal Scoring",
    short: "AI scoring that turned a manual proposal step into one automated pass",
    context: "Macincode Technologies",
    period: "2025 – 2026",
    stack: ["AI workflow", "LLM"],
    pipeline: [
      { label: "Proposal draft", kind: "input" },
      { label: "AI scoring", kind: "model" },
      { label: "Single pass", kind: "output" },
    ],
    built: ["Built an AI-based scoring workflow inside proposal generation."],
    outcome: "Replaced a manual step, reducing it to a single automated pass.",
    pending: ["Exact stack used", "Scoring criteria and an example"],
    featured: true,
  },
  {
    slug: "attendance-management-system",
    title: "Attendance Management System",
    short: "Attendance tracking and workforce records for construction sites",
    context: "Metaspede",
    period: "2026",
    stack: ["Next.js", ".NET Web API", "ASP.NET Core", "EF Core", "MySQL"],
    pipeline: [
      { label: "Site check-in", kind: "input" },
      { label: "Next.js app", kind: "process" },
      { label: ".NET API", kind: "process" },
      { label: "MySQL", kind: "store" },
      { label: "Reports", kind: "output" },
    ],
    built: [
      "Developed an attendance management module for structured tracking at construction sites.",
      "Implemented attendance tracking and employee data management.",
    ],
    pending: ["Screens", "Number of sites / workers"],
    featured: true,
  },
  {
    slug: "hr-recruitment-portal",
    title: "HR Recruitment Portal",
    short: "Candidate and recruitment management with queues and auth",
    context: "Project",
    period: "—",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Clerk", "Redis / BullMQ"],
    pipeline: [
      { label: "Candidates", kind: "input" },
      { label: "NestJS API", kind: "process" },
      { label: "BullMQ jobs", kind: "process" },
      { label: "Postgres", kind: "store" },
      { label: "Pipeline view", kind: "output" },
    ],
    built: ["Developed an HR recruitment portal for managing candidates and recruitment activities."],
    pending: ["Year", "What the queues do", "Screens"],
    featured: true,
  },
  {
    slug: "okr-management-mvp",
    title: "OKR Management MVP",
    short: "Objectives, key results and progress tracking",
    context: "Project",
    period: "—",
    stack: ["Next.js", "TypeScript"],
    pipeline: [
      { label: "Objectives", kind: "input" },
      { label: "Key results", kind: "process" },
      { label: "Progress", kind: "output" },
    ],
    built: [
      "Built an OKR management MVP for organisational objectives and key results.",
      "Goal management, key results and progress tracking.",
    ],
    pending: ["Year", "Screens", "Who used it"],
    featured: true,
  },
];

/** Smaller credits shown as a compact list under the featured rows. */
export const moreWork: { title: string; note: string; context: string }[] = [
  { title: "Laser Experts e-commerce & blog", note: "E-commerce site and blog pages", context: "Metaspede · 2026" },
  { title: "Two client websites + CMS panels", note: "Next.js with custom CMS administration", context: "Metaspede · 2026" },
  { title: "Monster Foods UI", note: "Vue.js UI build and QA sign-off across releases", context: "Macincode · 2025–26" },
  { title: "CRM dashboard", note: "React dashboard with app-specific workflows", context: "StartNet · 2024–25" },
  { title: "3 freelance client sites", note: "Requirements → deployment, SEO-ready, all shipped on schedule", context: "Freelance" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
