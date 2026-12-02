import { chapter } from "@/content/visibility";
import { alsoDid, experience } from "@/content/professional";
import { Section } from "@/components/ui/Section";
import { FadeInItem } from "@/components/ui/Reveal";

/** Experience as an edit decision list: in, out, reel (company), role, notes. */
export function Experience() {
  return (
    <Section
      id="experience"
      index={chapter("pro", "experience")}
      label="Experience"
      title={["The edit", <>decision <span className="serif-accent text-brand">list</span>.</>]}
    >
      <div className="t-meta hidden grid-cols-12 gap-6 border-b border-line pb-2 text-xs text-ink-2 md:grid">
        <span className="col-span-1">#</span>
        <span className="col-span-2">In → Out</span>
        <span className="col-span-3">Company</span>
        <span className="col-span-6">Role · notes</span>
      </div>
      <ol>
        {experience.map((job, i) => (
          <FadeInItem
            key={job.company + job.role}
            delay={i * 0.05}
            className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6"
          >
            <span className="t-meta hidden text-ink-2 md:col-span-1 md:block">{String(i + 1).padStart(3, "0")}</span>
            <span className="t-meta text-ink-2 tabular-nums md:col-span-2">
              {job.start} → {job.end}
            </span>
            <span className="t-h3 md:col-span-3">{job.company}</span>
            <div className="md:col-span-6">
              <p className="font-medium">{job.role}</p>
              <ul className="mt-2 space-y-1 text-[15px] text-ink-2">
                {job.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span aria-hidden className="mt-[0.7em] inline-block h-px w-3 shrink-0 bg-line-strong" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInItem>
        ))}
      </ol>
      <div className="mt-10 grid gap-3 md:grid-cols-12 md:gap-6">
        <h3 className="t-meta text-ink-2 md:col-span-3">Off the payroll</h3>
        <ul className="flex flex-wrap gap-2 md:col-span-9">
          {alsoDid.map((a) => (
            <li key={a} className="border border-line px-3 py-1.5 text-[14px] text-ink-2">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
