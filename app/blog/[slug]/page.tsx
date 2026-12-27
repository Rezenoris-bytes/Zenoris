import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, postDate, posts, readingTime, type Block } from "@/content/posts";
import { site } from "@/content/site";
import { PostList } from "@/components/blog/PostList";
import { RevealLines } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date, authors: [site.name] },
  };
}

function Body({ block }: { block: Block }) {
  if (typeof block === "string") return <p className="mt-6">{block}</p>;
  if ("h" in block) return <h2 className="t-h2 mt-14">{block.h}</h2>;
  if ("list" in block)
    return (
      <ul className="mt-6 list-disc space-y-3 pl-6 marker:text-tally">
        {block.list.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    );
  return (
    <pre
      tabIndex={0}
      aria-label={`${block.lang} code`}
      className="mt-6 overflow-x-auto rounded-[6px] border border-line bg-[#0b0c0e] p-5 font-mono text-[14px] leading-relaxed text-[#e6e6e6]"
    >
      <code>{block.code}</code>
    </pre>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+32px)]">
      <Link href="/blog" className="link-line inline-flex items-center gap-2 text-[15px]">
        <ArrowLeft aria-hidden className="size-4" /> All posts
      </Link>

      <article className="mx-auto max-w-[720px] pt-12 md:pt-20">
        <header>
          <p className="text-[15px] text-ink-2">
            {p.kind} · <time dateTime={p.date}>{postDate(p)}</time> · {readingTime(p)} min read
          </p>
          <RevealLines as="h1" immediate lines={[p.title]} className="t-h1 mt-4" />
          <p className="t-body-lg mt-6 text-ink-2">{p.summary}</p>
        </header>
        <div className="mt-10 border-t border-line-strong pt-4 text-[18px] leading-[1.7]">
          {p.body.map((b, i) => (
            <Body key={i} block={b} />
          ))}
        </div>
      </article>

      <aside aria-labelledby="more-posts" className="mt-24">
        <h2 id="more-posts" className="t-h3 mb-6">
          More posts
        </h2>
        <PostList posts={more} />
      </aside>
    </div>
  );
}
