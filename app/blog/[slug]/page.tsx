import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import Cover from "@/components/Cover";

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
    <div className="col page page-wide" data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <p className="post-meta">
        <Link href="/blog" className="crumb">Writing</Link>
        <span className="crumb">/</span>
        <span className="post-date">{post.dateDisplay}</span>
      </p>
      <h1 className="post-title">{post.title}</h1>

      <Cover slug={post.slug} cover={post.cover || undefined} className="post-cover" />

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
