import { ArrowUpRight } from "lucide-react";
import { chapter } from "@/content/visibility";
import { site } from "@/content/site";
import { DrawLine, RevealLines } from "@/components/ui/Reveal";
import { LocalTime } from "@/components/shared/LocalTime";
import { ConnectPanels } from "./ConnectPanels";

/** Closing section of the professional side: headline, a booking block beside a message block, then profile links. */
export function Connect() {
  return (
    <section id="contact" data-chapter="Connect" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <DrawLine />
        <p className="t-meta mt-6 flex gap-4 text-ink-2">
          <span className="text-ink">{String(chapter("contact")).padStart(2, "0")}</span>
          Let&apos;s connect
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <RevealLines id="contact-title" lines={["Got a problem", "worth solving?"]} className="t-display lg:col-span-8" />
          <p className="t-body-lg max-w-[36ch] text-ink-2 lg:col-span-4 lg:pb-2">
            I&apos;m open to full-stack and AI engineering roles, and to freelance builds.
          </p>
        </div>

        <ConnectPanels />

        <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-2 md:gap-5">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[14px] border border-line-strong px-6 py-6 transition-colors hover:border-ink hover:bg-surface md:px-9 md:py-7"
            >
              <span className="t-h2">{s.label}</span>
              <ArrowUpRight
                aria-hidden
                className="size-7 text-ink-2 transition-[transform,color] duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-tally"
                strokeWidth={1.5}
              />
            </a>
          ))}
        </div>

        <p className="mt-6 text-[15px] text-ink-2">
          It&apos;s <LocalTime /> in Salem, India.
        </p>
      </div>
    </section>
  );
}
