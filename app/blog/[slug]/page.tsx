import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} · Felix Omondi`,
    description: post.summary,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <div className="col page" data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <h1 className="page-title">
        <Link href="/blog" className="crumb">Writing</Link>
        <span className="crumb">/</span>
        {post.title}
      </h1>
      <p className="lede">{post.dateDisplay}</p>

      <hr className="my-12 border-[var(--border)]" />

      <article className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      {post.tags.length > 0 && (
        <p className="mt-12 font-mono text-xs text-[var(--text-muted)]">
          {post.tags.join(" · ")}
        </p>
      )}

      <Link href="/blog" className="more mt-8">
        <span aria-hidden="true">←</span> All writing
      </Link>
    </div>
  );
}
