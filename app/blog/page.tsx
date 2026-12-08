import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing · Felix Omondi",
  description: "Essays on AI agents, agent safety, and building software that acts.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="col page" data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <h1 className="page-title">Writing</h1>
      <p className="lede">Essays on AI agents, agent safety, and the systems around them.</p>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--text-secondary)]">Nothing published yet.</p>
      ) : (
        <div className="mt-10 space-y-7">
          {posts.map((p) => (
            <article key={p.slug}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-medium text-[var(--text)]">
                  <Link href={`/blog/${p.slug}`} className="hover:underline underline-offset-[3px] decoration-[var(--text-muted)]">
                    {p.title}
                  </Link>
                </h2>
                <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                  {p.dateDisplay}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-snug">
                {p.summary}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
