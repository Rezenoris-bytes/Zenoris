/** Professional content other than projects. Source: résumé. */

export const about = {
  lede: "I build web apps and the AI plumbing behind them.",
  body:
    "For a little over two years I've shipped React and Next.js products, Python and .NET back ends, CRM dashboards and business automations. Most of my recent work is retrieval: RAG pipelines, embeddings and knowledge graphs that let people ask a system a question instead of digging through documents and inboxes. I like taking a messy business process, drawing it as a pipeline, and making each stage something a machine can do reliably.",
  facts: [
    { k: "Based in", v: "Salem, Tamil Nadu" },
    { k: "Experience", v: "2+ years" },
    { k: "Now", v: "Software Developer, Metaspede" },
    { k: "Focus", v: "RAG · automation · full stack" },
  ],
};

export type ToolTrack = { name: string; items: string[] };

export const toolkit: ToolTrack[] = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "TanStack Query", "Zustand", "Recharts", "Vue.js (basic)"] },
  { name: "Backend", items: ["Python", "FastAPI", ".NET 8 · Clean Architecture · CQRS/MediatR", "Node.js", "Express", "NestJS", "REST", "JWT / OAuth"] },
  { name: "AI", items: ["RAG", "Knowledge graphs", "Embeddings", "Semantic & enterprise search", "LangChain", "Ollama / llama.cpp", "LLM pipelines"] },
  { name: "Data", items: ["PostgreSQL", "MSSQL", "MySQL", "MongoDB", "SQLite", "Multi-tenant RLS", "Chroma", "pgvector"] },
  { name: "Automation", items: ["n8n", "Airtable", "Gmail integration", "Firebase (Auth, FCM)", "Supabase", "Docker"] },
  { name: "Commerce & CMS", items: ["Shopify (Liquid, Storefront API)", "Sanity", "WordPress", "SEO"] },
  { name: "Quality", items: ["React Testing Library", "Git / GitHub", "CI/CD", "Postman"] },
];

export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  notes: string[];
};

export const experience: Job[] = [
  {
    company: "Metaspede",
    role: "Software Developer",
    start: "Jun 2026",
    end: "Present",
    notes: [
      "Two client websites in Next.js with custom CMS panels.",
      "E-commerce site and blog pages for Laser Experts.",
      "Attendance management module for construction sites.",
    ],
  },
  {
    company: "Macincode Technologies",
    role: "Associate Software Developer",
    start: "May 2025",
    end: "Apr 2026",
    notes: [
      "AI email automation with RAG, end to end, as primary developer.",
      "Enterprise and Knowledge Search: RAG + knowledge graphs, from scratch.",
      "Slot booking workflow in n8n, React and Airtable, built independently.",
      "Vue.js UI and QA sign-off for Monster Foods; AI proposal scoring.",
    ],
  },
  {
    company: "StartNet",
    role: "React Developer",
    start: "Oct 2024",
    end: "Mar 2025",
    notes: ["Intern Oct–Dec 2024, full-time Jan–Mar 2025.", "React CRM dashboard and website work; WordPress support."],
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    start: "—",
    end: "—",
    notes: ["3 client projects from requirements to deployment, all on schedule.", "Next.js site with a CMS panel; SEO-ready business sites."],
  },
  {
    company: "Algojaxson Globalsoft",
    role: "Web Developer Intern",
    start: "Jan 2024",
    end: "Feb 2024",
    notes: ["Frontend implementation, maintenance and UI improvements."],
  },
];

export const alsoDid = [
  "Organised SaaS tech events: logistics, communication, team coordination",
  "Supported D2C product events",
  "HackTech 2K22 participant",
];

/**
 * Lab: things he works with beyond client delivery. The topics come from the résumé's skill list;
 * the write-ups don't exist yet, so `note` is null and renders as a placeholder.
 */
export const lab: { title: string; tag: string; note: string | null }[] = [
  { title: "Knowledge graphs next to vector search", tag: "Retrieval", note: null },
  { title: "Local LLMs with Ollama / llama.cpp", tag: "Inference", note: null },
  { title: "Agent-style n8n workflows", tag: "Automation", note: null },
  { title: "Multi-tenant Postgres with row-level security", tag: "Data", note: null },
];
