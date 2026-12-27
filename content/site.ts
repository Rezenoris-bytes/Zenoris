/**
 * Site-wide identity. Every field here is editable; nothing else in the app hard-codes personal facts.
 * Source for professional facts: Vignesh_M_Resume.pdf (Sep 2026).
 * `null` values render as visible "add this" placeholders — never invent them.
 */
export const site = {
  name: "Vignesh M",
  monogram: "VM",
  role: "AI-integrated full-stack developer",
  location: "Salem, Tamil Nadu, India",
  timezone: "IST · UTC+5:30",
  /** Used for metadata, sitemap and OG. Set NEXT_PUBLIC_SITE_URL in Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Vignesh M — AI-integrated full-stack developer in Salem, India. RAG search, AI mail automation, n8n workflows and the React, Next.js, FastAPI and .NET apps around them.",
  email: "mvignesh370@gmail.com",
  /** Shown in the footer and the Let's connect section. */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vignesh-m-200225in/" },
    { label: "GitHub", href: "https://github.com/Rezenoris-bytes" },
  ],
  resumePath: null as string | null, // e.g. "/Vignesh_M_Resume.pdf" once copied to /public
  /**
   * Call booking in "Let's connect". With `calLink` null, visitors pick a time here and send it as a Google
   * Calendar invite or an email. Set it to a Cal.com link ("username/30min") to show that calendar instead,
   * which also hides times you're busy.
   */
  booking: {
    calLink: null as string | null,
    minutes: 30,
    /** 0 = Sunday … 6 = Saturday, times in IST */
    days: [1, 2, 3, 4, 5, 6] as number[],
    startHour: 10,
    endHour: 19,
    daysAhead: 45,
  },
  availability: "Open to full-stack and AI engineering roles",
  /** From his own character design sheet (O:\Zenoris). */
  motto: ["Build", "Learn", "Improve", "Repeat"],
  quote: "Better than yesterday.",
  /**
   * The portrait supplied in the project folder (a stylised, generated image). Swap for a real photo
   * when one is ready — the brief prefers real photography. Set to null to hide.
   */
  portrait: {
    src: "/brand/portrait.webp",
    alt: "Portrait of Vignesh: curly black hair, clear-framed glasses and a black shirt, lit from behind.",
  } as { src: string; alt: string } | null,
} as const;

/** Home-page sections, in order. */
export const sections = [
  { id: "about", label: "About" },
  { id: "toolkit", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Connect" },
];
