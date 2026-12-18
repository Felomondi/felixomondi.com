import Image from "next/image";
import Link from "next/link";
import { type Project, projectHref, siteLabel } from "@/lib/projects";

function ProjectLink({ href, className, children, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

export default function ProjectCard({ project, preview }: { project: Project; preview?: boolean }) {
  const href = projectHref(project);
  const external = Boolean(href && !href.startsWith("/"));
  const cover = <Image src={project.thumbnail} alt="" fill sizes="(max-width: 639px) 100vw, 320px" unoptimized />;

  return (
    <article className="card">
      {href ? (
        <ProjectLink href={href} className="cover" tabIndex={-1} aria-hidden="true">
          {cover}
        </ProjectLink>
      ) : (
        <div className="cover">{cover}</div>
      )}

      <div className="card-title">
        {href ? (
          <ProjectLink href={href}>
            {project.title}
            {external && <span className="ext" aria-hidden="true">↗</span>}
          </ProjectLink>
        ) : (
          <b>{project.title}</b>
        )}
        <span className="mono">{project.category}</span>
      </div>

      <p className="card-text">{preview ? project.blurb ?? project.description : project.description}</p>

      {preview ? (
        project.liveUrl && (
          <p className="card-site mono">
            <ProjectLink href={project.liveUrl} className="dl dl-soft" tabIndex={-1}>
              {siteLabel(project.liveUrl)}
            </ProjectLink>
          </p>
        )
      ) : (
        <>
          <p className="card-tags mono">{project.tags.join(" · ")}</p>
          <div className="card-links">
            {project.liveUrl && (
              <span>
                <ProjectLink href={project.liveUrl} className="dl">{siteLabel(project.liveUrl)}</ProjectLink>
                <span className="arr" aria-hidden="true">↗</span>
              </span>
            )}
            {project.githubUrl && (
              <>
                {project.liveUrl && <span className="slash" aria-hidden="true">/</span>}
                <span>
                  <ProjectLink href={project.githubUrl} className="dl">Source</ProjectLink>
                  <span className="arr" aria-hidden="true">↗</span>
                </span>
              </>
            )}
            {!project.liveUrl && project.slug && (
              <span>
                <ProjectLink href={`/projects/${project.slug}`} className="dl">Details</ProjectLink>
                <span className="arr" aria-hidden="true">→</span>
              </span>
            )}
          </div>
        </>
      )}
    </article>
  );
}
