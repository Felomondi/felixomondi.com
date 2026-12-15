import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

function ProjectLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const className =
    "inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)] hover:border-[var(--text)] hover:text-[var(--text)] transition-colors";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label} <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label} <span aria-hidden="true">→</span>
    </Link>
  );
}

export default function ProjectsPage() {
  return (
    <div className="col mt-12 sm:mt-[72px]" data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <h1 className="page-title">Projects</h1>
      <p className="lede">Things I&apos;ve built: full-stack systems, AI tooling, and product interfaces.</p>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => {
          const href = p.slug ? `/projects/${p.slug}` : p.liveUrl ?? p.githubUrl;
          return (
            <article key={p.title} className="flex min-w-0 flex-col">
              {href && (
                <Link
                  href={href}
                  target={p.slug ? undefined : "_blank"}
                  rel={p.slug ? undefined : "noopener noreferrer"}
                  aria-label={p.slug ? `Read the ${p.title} case study` : `Visit ${p.title}`}
                  className="project-thumbnail"
                >
                  <Image src={p.thumbnail} alt="" fill unoptimized />
                </Link>
              )}
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-base font-medium text-[var(--text)]">{p.title}</h2>
                <span className="text-right font-mono text-xs text-[var(--text-secondary)]">
                  {p.category}
                </span>
              </div>

              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-snug">
                {p.description}
              </p>

              <div className="mt-auto flex flex-col gap-3 pt-4">
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  {p.tags.join(" · ")}
                </p>

                {(p.liveUrl || p.githubUrl || p.slug) && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.liveUrl && (
                      <ProjectLink href={p.liveUrl} label={p.liveLabel ?? "Live demo"} external />
                    )}
                    {p.githubUrl && (
                      <ProjectLink href={p.githubUrl} label="Source" external />
                    )}
                    {p.slug && (
                      <ProjectLink href={`/projects/${p.slug}`} label="Case study" />
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
