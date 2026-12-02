import { chapter } from "@/content/visibility";
import { channels, interests, learning, personalIntro, showreel, trainingLog } from "@/content/personal";
import { RevealLines, FadeInItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";
import { Slate } from "@/components/ui/Frame";
import { HeroTimeline } from "@/components/timeline/HeroTimeline";
import { heroTracks } from "@/components/timeline/tracks";
import { site } from "@/content/site";

export function PersonalHero() {
  const h = personalIntro.headline;
  return (
    <section aria-labelledby="hero-title" className="container-x flex min-h-[92svh] flex-col justify-end pb-10 pt-[calc(var(--header-h)+48px)]">
      <p className="t-meta flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
        <span className="text-ink">V2 · Personal</span>
        <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />
        <span>Video · photo · training</span>
      </p>
      <RevealLines
        as="h1"
        id="hero-title"
        immediate
        delay={0.1}
        className="t-display mt-6 max-w-[15ch]"
        lines={[h.before, <><span className="serif-accent text-brand">{h.accent}</span>{h.after}</>]}
      />
      <div className="mt-8 max-w-[56ch]">
        {personalIntro.body ? (
          <p className="t-body-lg text-ink-2">{personalIntro.body}</p>
        ) : (
          <>
            <p className="t-body-lg text-ink-2">
              The same person as V1, on a different track — editing, shooting, creating and getting stronger.
              {" "}
              <span className="text-ink">{site.motto.join(". ")}.</span>
            </p>
            <Placeholder className="mt-4">a few sentences in your own voice</Placeholder>
          </>
        )}
      </div>
      <HeroTimeline active="personal" tracks={heroTracks} />
    </section>
  );
}

export function Showreel() {
  return (
    <Section id="showreel" index={chapter("personal", "showreel")} label="Showreel" title={["The", <><span className="serif-accent text-brand">reel</span>.</>]}>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-10 lg:col-start-3">
          <div className="border border-line bg-surface">
            <div className="t-meta flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-ink-2">
              <span className="flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-tally" /> Programme monitor
              </span>
              <span>{showreel.tools?.join(" · ") ?? "16:9"}</span>
            </div>
            {showreel.src ? (
              <div className="aspect-video">
                {/^https?:/.test(showreel.src) ? (
                  <iframe
                    src={showreel.src}
                    title={showreel.title}
                    loading="lazy"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="size-full"
                  />
                ) : (
                  <video src={showreel.src} poster={showreel.poster ?? undefined} controls preload="none" className="size-full" />
                )}
              </div>
            ) : (
              <Slate number="SC 01 · TK 01" title="Showreel" hint="Set showreel.src in content/personal.ts (YouTube / Vimeo embed or /public mp4)" className="border-0" />
            )}
          </div>
          {!showreel.tools && <Placeholder className="mt-4">editing tools you use</Placeholder>}
        </div>
      </div>
    </Section>
  );
}

export function Content() {
  return (
    <Section
      id="content"
      index={chapter("personal", "content")}
      label="Content"
      title={["Made for", <>the <span className="serif-accent text-brand">feed</span>.</>]}
      intro="Where the edits and photos end up."
    >
      <ul className="border-t border-line">
        {channels.filter((c) => c.href || showPlaceholders).map((c, i) => (
          <FadeInItem key={c.platform} delay={i * 0.05} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-center md:gap-6">
            <span className="t-meta text-ink-2 md:col-span-2">CH{i + 1}</span>
            <span className="t-h2 md:col-span-4">{c.platform}</span>
            <span className="text-ink-2 md:col-span-4">{c.what ?? <Placeholder>what you post</Placeholder>}</span>
            <span className="md:col-span-2 md:text-right">
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="link-line">
                  {c.handle ?? "Visit"} ↗
                </a>
              ) : (
                <Placeholder>link</Placeholder>
              )}
            </span>
          </FadeInItem>
        ))}
      </ul>
    </Section>
  );
}

export function Interests() {
  return (
    <Section id="interests" index={chapter("personal", "interests")} label="Interests" title={["What fills", <>the <span className="serif-accent text-brand">other</span> hours.</>]}>
      <ol className="border-t border-line">
        {interests.map((it, i) => (
          <FadeInItem key={it.title} delay={Math.min(i, 6) * 0.04} className="group grid items-baseline gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6">
            <span className="t-meta text-ink-2 md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
            <span className="t-h1 !text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] transition-colors duration-200 group-hover:text-brand md:col-span-6">
              {it.title}
            </span>
            <span className="text-ink-2 md:col-span-4">{it.note ?? <Placeholder>why it matters to you</Placeholder>}</span>
          </FadeInItem>
        ))}
      </ol>
    </Section>
  );
}

export function TrainingLog() {
  const entries = trainingLog.filter((e) => e.title || showPlaceholders);
  return (
    <Section
      id="training"
      index={chapter("personal", "training")}
      label="Training"
      title={["Training", <><span className="serif-accent text-brand">log</span>.</>]}
      intro={<>Progress in public — sessions, milestones and what I learned. The only rule: <span className="text-ink">{site.quote.toLowerCase()}</span></>}
    >
      <div className="t-meta hidden grid-cols-12 gap-6 border-b border-line pb-2 text-xs text-ink-2 md:grid">
        <span className="col-span-2">Date</span>
        <span className="col-span-4">Session</span>
        <span className="col-span-6">Note</span>
      </div>
      <ol>
        {entries.map((e, i) => (
          <FadeInItem key={i} delay={i * 0.05} className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6">
            <span className="t-meta text-ink-2 md:col-span-2">{e.date ?? "YYYY-MM-DD"}</span>
            <span className="font-medium md:col-span-4">{e.title ?? <Placeholder>session</Placeholder>}</span>
            <span className="text-ink-2 md:col-span-6">{e.note ?? <Placeholder>what changed</Placeholder>}</span>
          </FadeInItem>
        ))}
      </ol>
    </Section>
  );
}

export function Learning() {
  return (
    <Section
      id="learning"
      index={chapter("personal", "learning")}
      label="Learning"
      title={["Always", <>in <span className="serif-accent text-brand">progress</span>.</>]}
    >
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-3">
        {learning.filter((l) => l.title || showPlaceholders).map((l, i) => (
          <FadeInItem key={i} delay={i * 0.05} className="flex min-h-[180px] flex-col bg-paper p-6">
            <span className="t-meta text-xs text-ink-2">{l.kind}</span>
            <span className="t-h3 mt-auto pt-8">{l.title ?? <Placeholder>{l.kind.toLowerCase()}</Placeholder>}</span>
            {l.status && <span className="t-meta mt-2 text-xs text-ink-2">{l.status}</span>}
          </FadeInItem>
        ))}
      </ol>
    </Section>
  );
}
