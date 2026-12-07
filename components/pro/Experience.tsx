import { chapter } from "@/content/visibility";
import { alsoDid, experience, experienceStory } from "@/content/professional";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";
import { GrowthLine } from "./GrowthLine";

const BEATS = [
  ["situation", "The situation"],
  ["owned", "What I owned"],
  ["did", "What I did"],
  ["outcome", "What came of it"],
] as const;

/**
 * Experience as a story of growing responsibility: one thread, then each role in four beats, joined by
 * "what this taught me". Oldest first; an orange line fills as you scroll — the thread getting longer.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      index={chapter("pro", "experience")}
      label="Experience"
      title={["From features", <>to <span className="text-ink-2">owning products.</span></>]}
      intro={
        <>
          <span className="text-ink">{experienceStory.thread}</span> {experienceStory.intro}
          {showPlaceholders && experienceStory.draft && (
            <Placeholder className="mt-4 flex w-fit">draft narration — rewrite the thread and “taught” lines in your words</Placeholder>
          )}
        </>
      }
    >
      <GrowthLine>
        {experience.map((job, i) => {
          const last = i === experience.length - 1;
          return (
            <li key={job.company + job.role} className="relative grid gap-6 pb-16 pl-8 last:pb-0 md:pl-12 lg:grid-cols-12 lg:gap-6 lg:pl-0">
              {/* node on the line */}
              <span
                aria-hidden
                className={`absolute left-0 top-2 z-10 size-[11px] -translate-x-[5px] rounded-full border-2 border-paper lg:left-[calc(25%-12px)] ${
                  last ? "bg-tally" : "bg-ink"
                }`}
              />

              {/* dates */}
              <div className="lg:col-span-3 lg:pr-10 lg:text-right">
                <p className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-none tracking-[-0.045em] tabular-nums">
                  {job.start ?? "—"}
                </p>
                <p className="t-meta mt-2 text-[12px] text-ink-2">
                  {job.start ? <>to {job.end}</> : showPlaceholders ? <Placeholder>dates</Placeholder> : "Independent"}
                </p>
                {job.kind && <p className="t-meta mt-1 text-[12px] text-tally">{job.kind}</p>}
              </div>

              {/* story */}
              <FadeIn className="lg:col-span-8 lg:col-start-5">
                <h3 className="t-h2">
                  {job.role} <span className="text-ink-2">· {job.company}</span>
                </h3>
                <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                  {BEATS.map(([key, label]) => (
                    <div key={key}>
                      <dt className="t-meta text-[12px] text-ink-2">{label}</dt>
                      <dd className="mt-1.5 text-[15.5px] leading-relaxed">{job[key]}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-7 flex gap-3 border-l-2 border-tally pl-4 font-[family-name:var(--font-display)] text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] leading-snug tracking-[-0.025em]">
                  <span className="sr-only">{last ? "Where I am now: " : "What this taught me: "}</span>
                  <span>
                    <span aria-hidden className="t-meta mb-1 block text-[12px] tracking-[0.04em] text-ink-2">
                      {last ? "Where I am now" : "What this taught me"}
                    </span>
                    {job.taught}
                  </span>
                </p>
              </FadeIn>
            </li>
          );
        })}
      </GrowthLine>

      <div className="mt-16 grid gap-3 border-t border-line pt-8 md:grid-cols-12 md:gap-6">
        <h3 className="t-meta text-ink-2 md:col-span-3">Off the payroll</h3>
        <ul className="flex flex-wrap gap-2 md:col-span-9">
          {alsoDid.map((a) => (
            <li key={a} className="rounded-full border border-line px-3 py-1.5 text-[14px] text-ink-2">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
