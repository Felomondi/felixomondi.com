import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { SectionHead } from "@/components/Preview";

export const metadata: Metadata = {
  title: "Projects · Felix Omondi",
  description: "Things I've built: full-stack systems, AI tooling, and product interfaces.",
};

export default function ProjectsPage() {
  return (
    <div data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <div className="page-head">
        <SectionHead as="h1" title="Projects" soft="& Products">
          <span className="tabs num">{projects.length} projects</span>
        </SectionHead>
        <p className="lede">Things I&apos;ve built: full-stack systems, AI tooling, and product interfaces.</p>
      </div>

      <div className="cards page-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
