import Link from "next/link";
import { posts } from "@/content/posts";
import { chapter } from "@/content/visibility";
import { Section } from "@/components/ui/Section";
import { PostList } from "./PostList";

/** Latest posts on the home page. */
export function BlogTeaser() {
  return (
    <Section
      id="blog"
      index={chapter("blog")}
      label="Blog"
      title={["Articles", <>and <span className="text-ink-2">essays</span>.</>]}
      intro="Notes on the technology I work with: retrieval, automation and building software with AI."
    >
      <PostList posts={posts.slice(0, 3)} />
      <Link
        href="/blog"
        className="mt-8 inline-flex rounded-full border border-line-strong px-5 py-3 text-[15px] transition-colors hover:border-ink"
      >
        Read all posts
      </Link>
    </Section>
  );
}
