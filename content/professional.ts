/** Professional content other than projects. Facts: résumé (Sep 2026). */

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

/**
 * Stack. `icon` is a Simple Icons slug (https://simpleicons.org); leave it out and a neutral glyph is used.
 */
export type Tool = { name: string; icon?: string };
export type ToolTrack = { name: string; items: Tool[] };

export const toolkit: ToolTrack[] = [
  {
    name: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "TanStack Query", icon: "reactquery" },
      { name: "Zustand" },
      { name: "Recharts" },
      { name: "Vue.js", icon: "vuedotjs" },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: ".NET 8", icon: "dotnet" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express", icon: "express" },
      { name: "NestJS", icon: "nestjs" },
      { name: "REST APIs" },
      { name: "JWT / OAuth" },
    ],
  },
  {
    name: "AI",
    items: [
      { name: "LangChain", icon: "langchain" },
      { name: "Ollama", icon: "ollama" },
      { name: "RAG" },
      { name: "Knowledge graphs" },
      { name: "Embeddings" },
      { name: "Semantic search" },
    ],
  },
  {
    name: "Data",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Prisma", icon: "prisma" },
      { name: "Redis", icon: "redis" },
      { name: "MSSQL" },
      { name: "pgvector" },
      { name: "Chroma" },
    ],
  },
  {
    name: "Automation & cloud",
    items: [
      { name: "n8n", icon: "n8n" },
      { name: "Airtable", icon: "airtable" },
      { name: "Gmail API", icon: "gmail" },
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    name: "Commerce & CMS",
    items: [
      { name: "Shopify", icon: "shopify" },
      { name: "Sanity", icon: "sanity" },
      { name: "WordPress", icon: "wordpress" },
    ],
  },
  {
    name: "Workflow",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Postman", icon: "postman" },
      { name: "Testing Library", icon: "testinglibrary" },
    ],
  },
];

/* ───────────────────────── Experience, told as a story ─────────────────────────
 * Method: one thread for the whole career; each role in four beats (situation → what I owned →
 * what I did → outcome) and a "what this taught me" line that hands over to the next role.
 * Ordered oldest → newest so the growth reads top to bottom.
 *
 * Facts (companies, dates, what was built, outcomes) are from the résumé.
 * DRAFT: the `taught` lines and the thread are written for Vignesh to rewrite in his own words.
 */

export const experienceStory = {
  thread:
    "I started by building pages and features. Now I take a rough business process and own it — from the first conversation to a working, AI-assisted product.",
  intro: "Here’s how I grew from building features to owning products, one role at a time.",
  draft: true,
};

export type Job = {
  company: string;
  role: string;
  /** null when not known yet — shown as "Dates to add" */
  start: string | null;
  end: string | null;
  kind?: string;
  situation: string;
  owned: string;
  did: string;
  outcome: string;
  taught: string;
};

export const experience: Job[] = [
  {
    company: "Algojaxson Globalsoft",
    role: "Web Developer Intern",
    start: "Jan 2024",
    end: "Feb 2024",
    kind: "Internship",
    situation: "My first time inside a real codebase: a company website that had to keep working while it changed.",
    owned: "Front-end tasks the team handed me — new functionality, fixes and maintenance.",
    did: "Implemented website features in JavaScript using modern front-end practices, and made UI improvements across pages.",
    outcome: "A short internship that turned tutorials into habits: small changes, shipped carefully.",
    taught: "Build things properly before trying to build them fast.",
  },
  {
    company: "StartNet",
    role: "React Developer",
    start: "Oct 2024",
    end: "Mar 2025",
    kind: "Intern → full-time",
    situation: "A team shipping client websites and an internal CRM, with React and WordPress work arriving side by side.",
    owned: "The React CRM dashboard and its application-specific workflows, plus WordPress updates when projects needed them.",
    did: "Built the CRM dashboard in React and worked across React and WordPress projects based on what each client required.",
    outcome: "Moved from intern to full-time in January 2025.",
    taught: "A dashboard is only useful if it matches how people actually work.",
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    start: null,
    end: null,
    kind: "Independent",
    situation: "Small businesses that needed a website they could run themselves, without hiring a team.",
    owned: "Everything — requirements, design decisions, build, SEO and deployment.",
    did: "Built a full-stack Next.js site with its own CMS panel so the client could update content, and two SEO-ready business sites structured for search.",
    outcome: "3 client projects delivered end to end, all on schedule.",
    taught: "Owning a project means owning the first conversation, not just the code.",
  },
  {
    company: "Macincode Technologies",
    role: "Associate Software Developer",
    start: "May 2025",
    end: "Apr 2026",
    situation: "Information was buried in documents and inboxes, and too many steps between a request and a result were manual.",
    owned: "I was the primary developer on AI email automation, and built Enterprise & Knowledge Search from scratch.",
    did: "Combined RAG pipelines with knowledge-graph search; automated funeral-entry slot booking end to end in n8n, React and Airtable; added AI scoring to proposal generation; owned Vue.js UI and QA sign-off for Monster Foods.",
    outcome: "Manual information lookup replaced by search, and a manual proposal step reduced to a single automated pass.",
    taught: "Decide what to automate first — then design the pipeline before writing the code.",
  },
  {
    company: "Metaspede",
    role: "Software Developer",
    start: "Jun 2026",
    end: "Present",
    kind: "Now",
    situation: "Client work and product work running in parallel, each with its own stack and deadline.",
    owned: "Two client websites with custom CMS panels, the Laser Experts e-commerce site and blog, and an attendance module for construction sites.",
    did: "I move across front end, CMS, e-commerce and business modules as each project needs. I use AI to move faster, and I review and own everything that ships.",
    outcome: "In progress — several projects live at once.",
    taught: "Today: taking a rough business idea and owning it all the way to a working product.",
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
