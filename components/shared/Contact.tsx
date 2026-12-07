import { ArrowUpRight } from "lucide-react";
import { chapter } from "@/content/visibility";
import { site, type Mode } from "@/content/site";
import { RevealLines } from "@/components/ui/Reveal";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";
import { CopyEmail } from "./CopyEmail";
import { LocalTime } from "./LocalTime";

const copy: Record<Mode, { lines: React.ReactNode[]; intro: string; cta: string }> = {
  pro: {
    lines: ["Let’s build", <span key="b" className="text-paper/45">something useful.</span>],
    intro: "Roles, freelance builds, or a process you’d like a machine to take over. Email is the fastest way to reach me.",
    cta: "Start a conversation",
  },
  personal: {
    lines: ["Say hi,", <span key="b" className="text-paper/45">off the record.</span>],
    intro: "Collabs, edits, a shoot, or a training question — same inbox.",
    cta: "Send a message",
  },
};

/**
 * Closing block: an inverted panel with a big headline, one clear action (email), and the details
 * people look for next — copy email, local time, availability, socials.
 */
export function Contact({ mode }: { mode: Mode }) {
  const index = chapter(mode, "contact");
  const c = copy[mode];
  const socials = site.socials.filter((s) => s.href);
  const showSocials = socials.length > 0 || showPlaceholders;

  return (
    <section id="contact" data-chapter="Contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[10px] bg-ink px-[clamp(20px,4vw,64px)] pb-8 pt-[clamp(40px,6vw,88px)] text-paper">
          {/* corner crosshairs */}
          {["left-4 top-3", "right-4 top-3", "bottom-3 left-4", "bottom-3 right-4"].map((pos) => (
            <span key={pos} aria-hidden className={`absolute ${pos} font-mono text-[12px] leading-none text-paper/35`}>
              +
            </span>
          ))}

          <p className="t-meta flex items-center gap-3 text-[12px] text-paper/60">
            <span className="text-paper">{String(index).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-8 bg-paper/25" />
            Contact
          </p>

          <RevealLines
            as="h2"
            id="contact-title"
            lines={c.lines}
            className="mt-6 font-[family-name:var(--font-display)] text-[clamp(3rem,1.4rem+7vw,9rem)] leading-[0.9] tracking-[-0.06em]"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-paper/65 lg:col-span-6">{c.intro}</p>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-tally py-3 pl-6 pr-3 text-[16px] font-medium text-[#111] transition-transform duration-200 hover:-translate-y-0.5"
              >
                {c.cta}
                <span className="grid size-9 place-items-center rounded-full bg-[#111] text-tally transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </a>
              <CopyEmail email={site.email} onDark />
            </div>
          </div>

          <dl className={`mt-14 grid gap-px overflow-hidden rounded-[6px] border border-paper/15 bg-paper/15 sm:grid-cols-2 ${showSocials ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            <div className="bg-ink p-5">
              <dt className="t-meta text-[12px] text-paper/50">Email</dt>
              <dd className="mt-2 break-all text-[15px]">
                <a href={`mailto:${site.email}`} className="link-line">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="t-meta text-[12px] text-paper/50">Salem, India</dt>
              <dd className="mt-2 text-[15px]">
                <LocalTime /> <span className="text-paper/50">· IST</span>
              </dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="t-meta text-[12px] text-paper/50">Status</dt>
              <dd className="mt-2 flex items-center gap-2 text-[15px]">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {site.availability}
              </dd>
            </div>
            {showSocials && (
            <div className="bg-ink p-5">
              <dt className="t-meta text-[12px] text-paper/50">Elsewhere</dt>
              <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
                {socials.length > 0 ? (
                  socials.map((s) => (
                    <a key={s.label} href={s.href!} target="_blank" rel="noreferrer" className="link-line">
                      {s.label} ↗
                    </a>
                  ))
                ) : (
                  <Placeholder className="border-paper/30 text-paper/60">social links in content/site.ts</Placeholder>
                )}
              </dd>
            </div>
            )}
          </dl>

          {site.resumePath && (
            <a href={site.resumePath} className="t-meta mt-6 inline-block text-[12px] text-paper/60 underline-offset-4 hover:underline">
              Download résumé (PDF)
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
