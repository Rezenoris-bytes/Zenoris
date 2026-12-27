import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { postDate, readingTime, type Post } from "@/content/posts";
import { FadeInItem } from "@/components/ui/Reveal";

export function PostList({ posts, as: Heading = "h3" }: { posts: Post[]; as?: "h2" | "h3" }) {
  return (
    <ul className="border-t border-line-strong">
      {posts.map((p) => (
        <FadeInItem key={p.slug} className="border-b border-line-strong">
          <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-7 md:grid-cols-12 md:gap-6 md:py-9">
            <p className="text-[14px] text-ink-2 md:col-span-3">
              <span className="text-ink">{p.kind}</span>
              <br className="hidden md:block" />
              <span className="md:hidden"> · </span>
              <time dateTime={p.date}>{postDate(p)}</time> · {readingTime(p)} min read
            </p>
            <div className="md:col-span-8">
              <Heading className="t-h2 text-balance">{p.title}</Heading>
              <p className="mt-3 max-w-[60ch] text-[16px] text-ink-2">{p.summary}</p>
            </div>
            <ArrowUpRight
              aria-hidden
              className="hidden size-6 justify-self-end text-ink-2 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tally md:block"
              strokeWidth={1.5}
            />
          </Link>
        </FadeInItem>
      ))}
    </ul>
  );
}
