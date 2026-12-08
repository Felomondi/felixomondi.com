import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import Cover from "@/components/Cover";

export const metadata: Metadata = {
  title: "Writing · Felix Omondi",
  description: "Essays on AI agents, agent safety, and building software that acts.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="col page page-wide" data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <h1 className="page-title">Writing</h1>
      <p className="lede">Essays on AI agents, agent safety, and the systems around them.</p>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--text-secondary)]">Nothing published yet.</p>
      ) : (
        <div className="mt-10 space-y-10">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="post-row">
              <Cover slug={p.slug} cover={p.cover || undefined} className="post-thumb" />
              <div className="min-w-0">
                <h2 className="post-row-title">{p.title}</h2>
                <p className="post-row-summary">{p.summary}</p>
                <span className="post-row-date">{p.dateDisplay}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
