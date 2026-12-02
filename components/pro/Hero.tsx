import { site } from "@/content/site";
import { RevealLines } from "@/components/ui/Reveal";
import { HeroTimeline } from "@/components/timeline/HeroTimeline";
import { heroTracks } from "@/components/timeline/tracks";

export function ProHero() {
  return (
    <section aria-labelledby="hero-title" className="container-x flex min-h-[92svh] flex-col justify-end pb-10 pt-[calc(var(--header-h)+48px)]">
      <p className="t-meta flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
        <span className="text-ink">V1 · Professional</span>
        <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />
        <span>Full-stack + AI · Salem, IN</span>
      </p>

      <RevealLines
        as="h1"
        id="hero-title"
        immediate
        delay={0.1}
        className="t-display mt-6 max-w-[17ch]"
        lines={[
          <>{site.name} builds</>,
          <>
            <span className="serif-accent text-brand">AI systems</span> that do
          </>,
          <>real work.</>,
        ]}
      />

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <p className="t-body-lg text-ink-2 md:col-span-7">
          RAG search, AI mail automation and n8n workflows — plus the React, Next.js, FastAPI and .NET apps
          around them. Currently a software developer at Metaspede.
        </p>
        <div className="flex flex-wrap items-start gap-3 md:col-span-5 md:justify-end">
          <a href="#work" className="btn-wipe border border-ink px-5 py-3 text-[15px] font-medium">
            See the work
          </a>
          <a href={`mailto:${site.email}`} className="btn-wipe border border-line-strong px-5 py-3 text-[15px]">
            Email me
          </a>
        </div>
      </div>

      <HeroTimeline active="pro" tracks={heroTracks} />
    </section>
  );
}
