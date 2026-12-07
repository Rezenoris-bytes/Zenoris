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
    "Vignesh M — AI-integrated full-stack developer in Salem, India. RAG search, AI mail automation, n8n workflows and the React, Next.js, FastAPI and .NET apps around them. Off the clock: video, photography and training.",
  email: "mvignesh370@gmail.com",
  /** Fill these in — the résumé links them but doesn't print the URLs. */
  socials: [
    { label: "LinkedIn", href: null as string | null },
    { label: "GitHub", href: null as string | null },
    { label: "Instagram", href: null as string | null },
    { label: "YouTube", href: null as string | null },
  ],
  resumePath: null as string | null, // e.g. "/Vignesh_M_Resume.pdf" once copied to /public
  availability: "Open to full-stack and AI engineering roles",
  /** From his own character design sheet (O:\Zenoris). */
  motto: ["Build", "Learn", "Improve", "Repeat"],
  quote: "Better than yesterday.",
  tagline: "Same person · different vibes · always evolving",
  /**
   * The portrait supplied in the project folder (a stylised, generated image). Swap for a real photo
   * when one is ready — the brief prefers real photography. Set to null to hide.
   */
  portrait: {
    src: "/brand/portrait.webp",
    alt: "Portrait of Vignesh: curly black hair, clear-framed glasses and a black shirt, lit from behind.",
  } as { src: string; alt: string } | null,
} as const;

export type Mode = "pro" | "personal";

export const modes: Record<Mode, { track: string; label: string; short: string; href: string }> = {
  pro: { track: "V1", label: "Professional", short: "Pro", href: "/" },
  personal: { track: "V2", label: "Personal", short: "Life", href: "/personal" },
};

export const sections: Record<Mode, { id: string; label: string }[]> = {
  pro: [
    { id: "about", label: "About" },
    { id: "toolkit", label: "Toolkit" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "lab", label: "Lab" },
    { id: "contact", label: "Contact" },
  ],
  personal: [
    { id: "showreel", label: "Showreel" },
    { id: "content", label: "Content" },
    { id: "photography", label: "Photos" },
    { id: "interests", label: "Interests" },
    { id: "training", label: "Training" },
    { id: "learning", label: "Learning" },
    { id: "contact", label: "Contact" },
  ],
};
