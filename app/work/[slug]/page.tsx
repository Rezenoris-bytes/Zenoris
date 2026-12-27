import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, FolderGit2, Lock, PlayCircle } from "lucide-react";
import { getProject, projects, type CaseStudy } from "@/content/projects";
import { HeroLines } from "@/components/pro/HeroLines";
import { PipelineDiagram } from "@/components/pro/PipelineDiagram";
import { CaseNav } from "@/components/work/CaseNav";
import { RevealLines, FadeIn } from "@/components/ui/Reveal";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}` } };
}

/** Which sections have real content. In development every section shows (with "To add" markers). */
function sectionsFor(p: CaseStudy) {
  const has = {
    problem: !!(p.problem.who || p.problem.before),
    goal: !!(p.goal.prove || p.goal.constraints.length),
    architecture: p.architecture.pipeline.length > 0 || p.architecture.modules.length > 0,
    build: p.build.decisions.length + p.build.hardProblems.length + p.build.snippets.length > 0,
    demo: !!p.demo.video || p.demo.screenshots.length > 0,
    result: !!(p.result.worked || p.result.change || p.result.status || p.result.numbers.length),
  };
  const all = [
    { id: "problem", label: "Problem" },
    { id: "goal", label: "POC goal" },
    { id: "architecture", label: "How it works" },
    { id: "build", label: "How I built it" },
    { id: "demo", label: "Demo" },
    { id: "result", label: "Result" },
  ] as const;
  return all.filter((s) => has[s.id] || showPlaceholders);
}

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-[calc(var(--header-h)+64px)] border-t border-line py-14 md:py-20">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="t-meta text-[12px] text-ink-2">{String(n).padStart(2, "0")}</p>
          <h2 id={`${id}-h`} className="t-h2 mt-2">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="t-meta mb-2 text-[12px] text-ink-2">{children}</p>
);

/** Hides a label together with its missing answer in production; shows both (with a marker) in development. */
const Field = ({ has, className, children }: { has: boolean; className?: string; children: React.ReactNode }) =>
  has || showPlaceholders ? <div className={className}>{children}</div> : null;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const sections = sectionsFor(p);
  const num = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  const on = (id: string) => num(id) > 0;

  const links = [
    p.links.demo && { label: "Live demo", href: p.links.demo, Icon: ExternalLink },
    p.links.github && { label: "GitHub", href: p.links.github, Icon: FolderGit2 },
    p.links.video && { label: "Video", href: p.links.video, Icon: PlayCircle },
  ].filter(Boolean) as { label: string; href: string; Icon: typeof ExternalLink }[];

  return (
    <article className="container-x pb-24 pt-[calc(var(--header-h)+32px)]">
      <div className="t-meta flex items-center justify-between text-[12px] text-ink-2">
        <Link href="/#work" className="link-line inline-flex items-center gap-2 text-ink">
          <ArrowLeft aria-hidden className="size-4" /> All work
        </Link>
        <span>
          Case study {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* 1 · Header */}
      <header className="pb-12 pt-12 md:pt-16">
        <p className="t-meta text-[12px] text-ink-2">{p.client ?? p.context}</p>
        <RevealLines as="h1" immediate lines={[p.title]} className="t-display mt-4 max-w-[16ch]" />
        <p className="t-body-lg mt-6 max-w-[54ch] text-ink-2">{p.summary}</p>

        <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
          {[
            ["My role", p.role],
            ["Timeline", p.timeline],
            ["Where", p.context],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper p-4">
              <dt className="t-meta text-[12px] text-ink-2">{k}</dt>
              <dd className="mt-1.5 text-[15px]">{v ?? <Placeholder>{String(k).toLowerCase()}</Placeholder>}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-[13px] text-ink-2">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="t-meta inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[12px] text-paper transition-opacity hover:opacity-85"
            >
              <Icon aria-hidden className="size-3.5" /> {label}
            </a>
          ))}
          {links.length === 0 && <Placeholder>live demo, GitHub or video link</Placeholder>}
          {p.confidential && (
            <span className="t-meta inline-flex items-center gap-2 text-[12px] text-ink-2">
              <Lock aria-hidden className="size-3.5" /> Client work — names and data anonymised
            </span>
          )}
        </div>
      </header>

      {p.lines && (
        <section aria-labelledby="lines-title" className="-mx-[var(--gutter)] pb-16 pt-6 md:pb-24">
          <RevealLines id="lines-title" lines={p.lines.title} className="t-h1 px-[var(--gutter)]" />
          <div className="mt-8 flex h-[clamp(280px,38vw,440px)] flex-col">
            <HeroLines fade results={p.lines.results.map((label) => ({ label }))} />
          </div>
        </section>
      )}

      <CaseNav items={sections.map((s) => ({ id: s.id, label: s.label }))} />

      {/* 2 · Problem */}
      {on("problem") && (
        <Block id="problem" n={num("problem")} title="The problem">
          <div className="grid gap-8 md:grid-cols-2">
            <Field has={!!p.problem.who}>
              <Label>Who needed it</Label>
              <p className="t-body-lg">{p.problem.who ?? <Placeholder>who needed this</Placeholder>}</p>
            </Field>
            <Field has={!!p.problem.before}>
              <Label>What was broken or slow</Label>
              <p className="t-body-lg">{p.problem.before ?? <Placeholder>what was broken or slow before</Placeholder>}</p>
            </Field>
          </div>
        </Block>
      )}

      {/* 3 · POC goal */}
      {on("goal") && (
        <Block id="goal" n={num("goal")} title="POC goal">
          <Field has={!!p.goal.prove} className="mb-8">
          <Label>What I set out to prove</Label>
          <p className="t-body-lg max-w-[60ch]">{p.goal.prove ?? <Placeholder>what the proof of concept had to prove</Placeholder>}</p>
          </Field>
          <Field has={p.goal.constraints.length > 0}>
          <Label>Constraints</Label>
          {p.goal.constraints.length ? (
            <ul className="flex flex-wrap gap-2">
              {p.goal.constraints.map((c) => (
                <li key={c} className="rounded-full border border-line-strong px-3 py-1.5 text-[14px]">
                  {c}
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder>time, budget, team size</Placeholder>
          )}
          </Field>
        </Block>
      )}

      {/* 4 · How it works */}
      {on("architecture") && (
        <Block id="architecture" n={num("architecture")} title="How it works">
          <FadeIn className="border border-line bg-surface">
            <div className="t-meta flex items-center justify-between border-b border-line px-4 py-2.5 text-[12px] text-ink-2">
              <span className="flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-tally" /> Flow
              </span>
              <span>{p.architecture.pipeline.length} stages</span>
            </div>
            <div className="overflow-x-auto p-6 md:p-8">
              <PipelineDiagram nodes={p.architecture.pipeline} orientation="horizontal" />
            </div>
          </FadeIn>
          <ol className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {p.architecture.modules.map((m, k) => (
              <li key={m.name} className="border-t border-line pt-4">
                <p className="t-meta text-[12px] text-ink-2">Module {String(k + 1).padStart(2, "0")}</p>
                <p className="t-h3 mt-1.5">{m.name}</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{m.text}</p>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {/* 5 · How I built it */}
      {on("build") && (
        <Block id="build" n={num("build")} title="How I built it">
          <Field has={p.build.decisions.length > 0} className="mb-12">
          <Label>Key decisions — and why</Label>
          {p.build.decisions.length ? (
            <ul className="divide-y divide-line border-y border-line">
              {p.build.decisions.map((d) => (
                <li key={d.title} className="grid gap-2 py-4 md:grid-cols-[1fr_1.4fr] md:gap-8">
                  <p className="font-medium">{d.title}</p>
                  <p className="text-[15.5px] text-ink-2">{d.why}</p>
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder>2–3 decisions, e.g. “chose X over Y because…”</Placeholder>
          )}
          </Field>

          <Field has={p.build.hardProblems.length > 0} className="mb-12">
            <Label>Hard problems</Label>
            {p.build.hardProblems.length ? (
              <ol className="grid gap-4 md:grid-cols-2">
                {p.build.hardProblems.map((h, k) => (
                  <li key={h.problem} className="border border-line p-5">
                    <p className="t-meta text-[12px] text-tally">Problem {k + 1}</p>
                    <p className="mt-2 font-medium">{h.problem}</p>
                    <p className="mt-3 text-[15px] text-ink-2">
                      <span className="text-ink">How I solved it: </span>
                      {h.solution}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <Placeholder>2–3 hard problems and how you solved them</Placeholder>
            )}
          </Field>

          <Field has={p.build.snippets.length > 0}>
            <Label>Code worth showing</Label>
            {p.build.snippets.length ? (
              <div className="space-y-6">
                {p.build.snippets.map((s) => (
                  <figure key={s.title} className="overflow-hidden rounded-[6px] border border-line">
                    <figcaption className="t-meta flex justify-between border-b border-line bg-surface px-4 py-2 text-[12px] text-ink-2">
                      <span>{s.title}</span>
                      <span>{s.lang}</span>
                    </figcaption>
                    <pre className="overflow-x-auto bg-[#0b0c0e] p-4 font-mono text-[13px] leading-relaxed text-[#e6e6e6]">
                      <code>{s.code}</code>
                    </pre>
                    {s.note && <p className="border-t border-line px-4 py-3 text-[14px] text-ink-2">{s.note}</p>}
                  </figure>
                ))}
              </div>
            ) : (
              <Placeholder>one or two short, interesting snippets</Placeholder>
            )}
          </Field>
        </Block>
      )}

      {/* 6 · Demo */}
      {on("demo") && (
        <Block id="demo" n={num("demo")} title="Demo">
          {p.demo.video ? (
            <div className="aspect-video overflow-hidden rounded-[6px] border border-line bg-surface">
              {/^https?:/.test(p.demo.video) ? (
                <iframe src={p.demo.video} title={`${p.title} demo`} loading="lazy" allowFullScreen className="size-full" />
              ) : (
                <video src={p.demo.video} controls preload="none" className="size-full" />
              )}
            </div>
          ) : (
            <Placeholder>60–90 s screen recording of the main flow</Placeholder>
          )}
          {p.demo.screenshots.length > 0 ? (
            <ol className="mt-8 grid gap-6 md:grid-cols-2">
              {p.demo.screenshots.map((s, k) => (
                <li key={s.src}>
                  <figure>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-line bg-surface">
                      <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 flex gap-3 text-[14px] text-ink-2">
                      <span className="t-meta text-tally">{String(k + 1).padStart(2, "0")}</span>
                      {s.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          ) : (
            <Placeholder className="mt-4">3–5 annotated screenshots (blur or mock client data)</Placeholder>
          )}
        </Block>
      )}

      {/* 7 · Result & learnings */}
      {on("result") && (
        <Block id="result" n={num("result")} title="Result & learnings">
          {p.result.numbers.length > 0 && (
            <dl className="mb-10 grid gap-px border border-line bg-line sm:grid-cols-3">
              {p.result.numbers.map((n) => (
                <div key={n.label} className="bg-paper p-5">
                  <dd className="font-[family-name:var(--font-display)] text-[2.5rem] leading-none tracking-[-0.05em]">{n.value}</dd>
                  <dt className="mt-2 text-[14px] text-ink-2">{n.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <div className="grid gap-8 md:grid-cols-3">
            <Field has={!!p.result.worked}>
              <Label>What worked</Label>
              <p className="text-[15.5px] leading-relaxed">{p.result.worked ?? <Placeholder>what worked</Placeholder>}</p>
            </Field>
            <Field has={!!p.result.change}>
              <Label>What I’d change</Label>
              <p className="text-[15.5px] leading-relaxed">{p.result.change ?? <Placeholder>what you’d do differently</Placeholder>}</p>
            </Field>
            <Field has={!!p.result.status}>
              <Label>Status</Label>
              <p className="text-[15.5px] leading-relaxed">{p.result.status ?? <Placeholder>POC → production?</Placeholder>}</p>
            </Field>
          </div>
        </Block>
      )}

      {/* 8 · Next / previous */}
      <nav aria-label="More case studies" className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
        {[
          { p: prev, dir: "Previous" as const },
          { p: next, dir: "Next" as const },
        ].map(({ p: x, dir }) => (
          <Link
            key={dir}
            href={`/work/${x.slug}`}
            className={`group flex flex-col gap-3 bg-paper p-6 transition-colors hover:bg-surface md:p-8 ${dir === "Next" ? "md:items-end md:text-right" : ""}`}
          >
            <span className="t-meta flex items-center gap-2 text-[12px] text-ink-2">
              {dir === "Previous" && <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-1" />}
              {dir} project
              {dir === "Next" && <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-1" />}
            </span>
            <span className="t-h2">{x.title}</span>
            <span className="max-w-[40ch] text-[14px] text-ink-2">{x.summary}</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
