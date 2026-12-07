import { site } from "@/content/site";
import { experience } from "@/content/professional";
import { SplitHero } from "@/components/shared/SplitHero";

export function ProHero() {
  const now = experience[experience.length - 1];
  return (
    <SplitHero
      mode="pro"
      kicker={
        <>
          <span className="text-ink">V1 · Professional</span>
          <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />
          <span>Full-stack + AI · Salem, IN</span>
        </>
      }
      lines={[
        <>I build</>,
        <span key="ai" className="text-ink-2">AI systems</span>,
        <>that do</>,
        <>real work.</>,
      ]}
      body={
        <>
          RAG search, AI mail automation and n8n workflows — plus the React, Next.js, FastAPI and .NET apps
          around them.
        </>
      }
      links={[
        { label: "View selected work", href: "#work" },
        { label: "How I got here", href: "#experience" },
      ]}
      card={{
        image: site.portrait,
        overlay: "Hi, I’m Vignesh.",
        title: `${now.role} · ${now.company}`,
        text: "Turning rough business ideas into working products, with AI doing the heavy lifting where it helps.",
        link: { label: "About me", href: "#about" },
      }}
    />
  );
}
