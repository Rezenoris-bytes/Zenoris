import Image from "next/image";
import type { Mode } from "@/content/site";
import { RevealLines } from "@/components/ui/Reveal";
import { MonoLink } from "@/components/ui/MonoLink";
import { HeroTimeline } from "@/components/timeline/HeroTimeline";
import { heroTracks } from "@/components/timeline/tracks";

type Card = {
  image: { src: string; alt: string } | null;
  overlay: string;
  title: string;
  text: string;
  link: { label: string; href: string };
};

/**
 * Split hero: statement on the left, a portrait card on the right, divided by a hairline with
 * crosshair marks (studio-grid detail). The two-track timeline runs underneath both halves.
 */
export function SplitHero({
  mode,
  kicker,
  lines,
  body,
  links,
  card,
}: {
  mode: Mode;
  kicker: React.ReactNode;
  lines: React.ReactNode[];
  body: React.ReactNode;
  links: { label: string; href: string }[];
  card: Card;
}) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_20%_0%,var(--surface)_0%,var(--paper)_60%)]"
    >
      {/* centre hairline + crosshairs (desktop) */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-line lg:block" />
      <span aria-hidden className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-[12px] leading-none text-ink-2 lg:block">
        +
      </span>

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 pb-10 pt-[calc(var(--header-h)+40px)] lg:grid-cols-2 lg:gap-0">
        {/* statement */}
        <div className="lg:pr-[clamp(24px,5vw,88px)]">
          <p className="t-meta flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink-2">{kicker}</p>
          <RevealLines as="h1" id="hero-title" immediate delay={0.1} className="t-display mt-6 !text-[clamp(2.75rem,1.1rem+4.4vw,5.75rem)]" lines={lines} />
          <div className="t-body-lg mt-7 max-w-[44ch] text-ink-2">{body}</div>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            {links.map((l) => (
              <MonoLink key={l.href} href={l.href}>
                {l.label}
              </MonoLink>
            ))}
          </div>
        </div>

        {/* portrait card */}
        <div className="lg:pl-[clamp(24px,5vw,88px)]">
          <figure className="page-in mx-auto w-full max-w-[560px]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[6px] bg-surface">
              {card.image && (
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover object-[50%_25%]"
                />
              )}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span aria-hidden className="absolute left-4 top-4 font-mono text-[12px] leading-none text-white/80">+</span>
              <span aria-hidden className="absolute right-4 top-4 font-mono text-[12px] leading-none text-white/80">+</span>
              <p className="absolute inset-x-5 bottom-4 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.4rem+3.4vw,4.4rem)] leading-[0.95] tracking-[-0.055em] text-white">
                {card.overlay}
              </p>
            </div>
            <figcaption className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="t-h3">{card.title}</p>
                <p className="mt-1.5 max-w-[38ch] text-[15px] leading-snug text-ink-2">{card.text}</p>
              </div>
              <MonoLink href={card.link.href} className="justify-self-start sm:justify-self-end">
                {card.link.label}
              </MonoLink>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="container-x relative pb-12">
        <HeroTimeline active={mode} tracks={heroTracks} />
      </div>
    </section>
  );
}
