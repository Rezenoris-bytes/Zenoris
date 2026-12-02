import { chapter } from "@/content/visibility";
import { site, type Mode } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Placeholder } from "@/components/ui/Placeholder";
import { CopyEmail } from "./CopyEmail";

const copy: Record<Mode, { title: React.ReactNode[]; intro: string }> = {
  pro: {
    title: ["Let's build", <><span className="serif-accent text-brand">something</span> useful.</>],
    intro: "Roles, freelance builds, or a process you'd like a machine to take over — email is fastest.",
  },
  personal: {
    title: ["Say hi,", <><span className="serif-accent text-brand">off the record</span>.</>],
    intro: "Collabs, edits, a shoot, or a training question — same inbox.",
  },
};

export function Contact({ mode }: { mode: Mode }) {
  const index = chapter(mode, "contact");
  return (
    <Section id="contact" index={index} label="Contact" title={copy[mode].title} intro={copy[mode].intro}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <a
            href={`mailto:${site.email}`}
            className="link-line break-all text-[clamp(1.5rem,1rem+2.6vw,3.25rem)] font-medium tracking-[-0.03em]"
          >
            {site.email}
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <CopyEmail email={site.email} />
            {site.resumePath ? (
              <a href={site.resumePath} className="btn-wipe border border-line-strong px-4 py-2.5 text-[14px]">
                Résumé (PDF)
              </a>
            ) : (
              <Placeholder>résumé PDF in /public</Placeholder>
            )}
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {site.socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-line text-[15px]">
                    {s.label} ↗
                  </a>
                ) : (
                  <Placeholder>{s.label} URL</Placeholder>
                )}
              </li>
            ))}
          </ul>
          <p className="t-meta mt-10 text-ink-2">
            {site.availability} · {site.timezone}
          </p>
        </div>
      </div>
    </Section>
  );
}
