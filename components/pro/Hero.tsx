import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { HeroStory } from "./HeroStory";

/** Full-screen opening: changing technology turned into real work, then into each result. */
export function ProHero() {
  const button = "inline-flex min-h-13 items-center gap-2.5 rounded-full px-5 text-[17px] font-medium transition-colors sm:px-7";

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-[calc(var(--header-h)+16px)] md:pb-10"
    >
      <div className="container-x flex w-full flex-1 flex-col items-center pb-[clamp(1.25rem,4vh,2.5rem)] text-center">
        <HeroStory />
        <p className="t-body-lg mt-2 max-w-[62ch] text-balance text-ink-2">
          I&apos;m Vignesh, a full-stack developer. I learn what&apos;s new and use it to solve real business problems.
        </p>
        <div className="mt-[clamp(1rem,3vh,2rem)] flex flex-wrap justify-center gap-3">
          <Link href="/#work" className={`${button} bg-tally text-[#111] hover:bg-ink hover:text-paper`}>
            See my work
            <ArrowDown aria-hidden className="size-[18px]" />
          </Link>
          <Link href="/#contact" className={`${button} border border-line-strong bg-paper hover:border-ink`}>
            Book a call
          </Link>
        </div>
      </div>
    </section>
  );
}
