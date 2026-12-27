import type { Metadata } from "next";
import { posts } from "@/content/posts";
import { PostList } from "@/components/blog/PostList";
import { RevealLines } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles and essays on retrieval, automation and building software with AI.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+64px)] md:pt-[calc(var(--header-h)+96px)]">
      <RevealLines as="h1" immediate lines={["Articles and essays"]} className="t-display" />
      <p className="t-body-lg mt-6 max-w-[56ch] text-ink-2">
        Notes on the technology I work with: retrieval, automation and building software with AI.
      </p>
      <div className="mt-14">
        <PostList posts={posts} as="h2" />
      </div>
    </div>
  );
}
