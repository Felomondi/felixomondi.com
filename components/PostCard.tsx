import Link from "next/link";
import Cover from "@/components/Cover";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  const href = `/blog/${post.slug}`;
  const coverless = !post.cover || post.cover === "none";

  return (
    <article className="card">
      {coverless && post.pullquote ? (
        <Link href={href} className="cover textcard" tabIndex={-1} aria-hidden="true">
          <span className="mono">{post.tags.join(" · ")}</span>
          <p>“{post.pullquote}”</p>
        </Link>
      ) : (
        <Link href={href} className="cover" tabIndex={-1} aria-hidden="true">
          <Cover slug={post.slug} cover={coverless ? undefined : post.cover} className="cover-fill" />
        </Link>
      )}
      <div className="card-title">
        <Link href={href}>{post.title}</Link>
        <span className="mono">{shortDate(post.date)}</span>
      </div>
      <p className="card-text clamp">{post.summary}</p>
    </article>
  );
}

export function shortDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}
