import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { clientSites, moreWork, projects } from "@/content/projects";
import { FadeIn, FadeInItem } from "@/components/ui/Reveal";
import { HeroLines } from "./HeroLines";

/** One project with its screenshot, one with its moving lines, the rest as plain rows, then live client sites. Smaller credits are folded away. */
export function WorkList() {
  const [lead, ...others] = projects;
  const drawn = others.find((p) => p.lines);
  const rest = others.filter((p) => p !== drawn);
  const shot = lead.demo.screenshots.find((s) => s.src.includes("product")) ?? lead.demo.screenshots[0];

  return (
    <div>
      <FadeIn>
        <Link href={`/work/${lead.slug}`} className="group grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
          {shot && (
            <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line-strong lg:col-span-7">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
              />
            </div>
          )}
          <div className="lg:col-span-5">
            <h3 className="t-h1">{lead.title}</h3>
            <p className="t-body-lg mt-4 max-w-[40ch] text-ink-2">{lead.summary}</p>
            <span className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 text-[16px] font-medium text-paper transition-opacity group-hover:opacity-85">
              View project
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </FadeIn>

      {drawn?.lines && (
        <FadeIn className="mt-20 md:mt-32">
          <Link href={`/work/${drawn.slug}`} data-lines-area className="group block">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <h3 className="t-h1">{drawn.title}</h3>
                <p className="t-body-lg mt-4 max-w-[46ch] text-ink-2">{drawn.lines.title.join(" ")}</p>
              </div>
              <span className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-6 text-[16px] font-medium text-paper transition-opacity group-hover:opacity-85 lg:self-auto">
                View project
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
            <div className="-mx-[var(--gutter)] mt-8 flex h-[clamp(260px,32vw,400px)] flex-col">
              <HeroLines fade results={drawn.lines.results.map((label) => ({ label }))} />
            </div>
          </Link>
        </FadeIn>
      )}

      <ul className="mt-16 border-t border-line-strong md:mt-24">
        {rest.map((p) => (
          <FadeInItem key={p.slug} className="border-b border-line-strong">
            <Link
              href={`/work/${p.slug}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 md:grid-cols-[5fr_6fr_auto] md:py-9"
            >
              <h3 className="t-h2 text-balance">{p.title}</h3>
              <p className="col-start-1 text-[17px] leading-relaxed text-ink-2 md:col-start-2 md:max-w-[46ch]">{p.summary}</p>
              <span className="col-start-2 row-span-2 row-start-1 grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-200 group-hover:border-tally group-hover:bg-tally group-hover:text-[#111] md:col-start-3 md:row-span-1">
                <ArrowRight aria-hidden className="size-5" strokeWidth={1.6} />
              </span>
            </Link>
          </FadeInItem>
        ))}
      </ul>

      <h3 className="t-h1 mt-20 md:mt-32">Client websites, live now</h3>
      <ul className="mt-8 grid gap-x-8 gap-y-12 md:mt-12 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
        {clientSites.map((s) => (
          <FadeInItem key={s.href}>
            <a href={s.href} target="_blank" rel="noopener" className="group block">
              <div className="relative aspect-[9/5] overflow-hidden rounded-[14px] border border-line-strong">
                <Image
                  src={s.image}
                  alt={`Home page of ${s.name}`}
                  fill
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h4 className="t-h3">{s.name}</h4>
                  <p className="mt-1 text-[17px] leading-relaxed text-ink-2">{s.note}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-200 group-hover:border-tally group-hover:bg-tally group-hover:text-[#111]">
                  <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.6} />
                  <span className="sr-only">Opens in a new tab</span>
                </span>
              </div>
            </a>
          </FadeInItem>
        ))}
      </ul>

      <details className="group/more mt-16">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-line-strong px-5 text-[16px] transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
          {moreWork.length} smaller projects
          <ChevronDown aria-hidden className="size-4 transition-transform duration-200 group-open/more:rotate-180" />
        </summary>
        <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {moreWork.map((w) => (
            <li key={w.title} className="text-[16px]">
              <span className="block font-medium">{w.title}</span>
              <span className="text-ink-2">{w.note}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
