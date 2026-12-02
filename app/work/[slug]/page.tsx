import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { PipelineDiagram } from "@/components/pro/PipelineDiagram";
import { RevealLines, FadeIn } from "@/components/ui/Reveal";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.short, alternates: { canonical: `/work/${p.slug}` } };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const featured = projects.filter((x) => x.featured);
  const i = featured.findIndex((x) => x.slug === p.slug);
  const next = featured[(i + 1) % featured.length];

  return (
    <article className="container-x pb-24 pt-[calc(var(--header-h)+40px)]">
      <div className="t-meta flex items-center justify-between text-ink-2">
        <Link href="/#work" className="link-line inline-flex items-center gap-2 text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Back to work
        </Link>
        <span>
          {String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
        </span>
      </div>

      <header className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="t-meta text-ink-2">{p.context}</p>
          <RevealLines as="h1" immediate lines={[p.title]} className="t-h1 mt-4" />
          <p className="t-body-lg mt-6 max-w-[52ch] text-ink-2">{p.short}.</p>
        </div>
        <dl className="t-meta self-end divide-y divide-line border-y border-line text-[12px] lg:col-span-4">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-ink-2">Period</dt>
            <dd>{p.period}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-ink-2">Stack</dt>
            <dd className="text-right normal-case tracking-normal">{p.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      <FadeIn className="mt-14 border border-line bg-surface">
        <div className="t-meta flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-ink-2">
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-tally" /> How it&apos;s wired
          </span>
          <span>{p.pipeline.length} stages</span>
        </div>
        <div className="overflow-x-auto p-6 md:p-8">
          <PipelineDiagram nodes={p.pipeline} orientation="horizontal" />
        </div>
      </FadeIn>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="built">
          <h2 id="built" className="t-h2">What I built</h2>
          <ul className="mt-6 space-y-3 t-body-lg">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="mt-[0.75em] inline-block h-px w-4 shrink-0 bg-tally" />
                {b}
              </li>
            ))}
          </ul>
        </section>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {p.outcome && (
            <section aria-labelledby="outcome">
              <h2 id="outcome" className="t-meta text-ink-2">Outcome</h2>
              <p className="t-h3 mt-3">{p.outcome}</p>
            </section>
          )}
          {showPlaceholders && p.pending.length > 0 && (
            <section aria-labelledby="pending">
              <h2 id="pending" className="t-meta text-ink-2">Still to add to this page</h2>
              <ul className="mt-3 flex flex-col items-start gap-2">
                {p.pending.map((x) => (
                  <li key={x}>
                    <Placeholder>{x}</Placeholder>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-24 flex items-end justify-between gap-6 border-t border-line pt-8"
      >
        <span>
          <span className="t-meta text-ink-2">Next project</span>
          <span className="t-h1 mt-2 block transition-colors duration-200 group-hover:text-brand">{next.title}</span>
        </span>
        <ArrowRight aria-hidden className="mb-3 size-8 shrink-0 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.4} />
      </Link>
    </article>
  );
}
