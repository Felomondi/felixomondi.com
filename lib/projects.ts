export type Project = {
  title: string;
  thumbnail: string;
  slug: string | null;
  featured?: boolean;
  blurb?: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "Remi",
    thumbnail: "/projects/remi-cover.webp",
    featured: true,
    blurb: "Log expenses with your voice.",
    slug: null,
    category: "voice · fintech",
    description: "Tracking expenses should be as easy as speaking",
    tags: ["ios", "voice recognition", "ai"],
    githubUrl: null,
    liveUrl: "https://www.getremiapp.com/",
  },
  {
    title: "Relynt",
    thumbnail: "/projects/relynt-cover.webp",
    featured: true,
    blurb: "Check AI agent actions against policies in under 40 ms.",
    slug: null,
    category: "ai infrastructure",
    description:
      "Write-action firewall that evaluates AI agent requests against declarative policies in under 40ms, returning allow, block, or escalate decisions before execution.",
    tags: ["typescript", "python", "fastapi", "tailwind css", "supabase", "openai"],
    githubUrl: null,
    liveUrl: "https://relynt.vercel.app/",
  },
  {
    title: "Erviq",
    thumbnail: "/projects/erviq-cover.webp",
    slug: null,
    category: "ai agents · revenue",
    description:
      "AI agents that run revenue operations for agencies, from first lead to paid invoice.",
    tags: ["next.js", "typescript", "supabase", "trigger.dev", "openai"],
    githubUrl: null,
    liveUrl: "https://www.erviq.com/",
  },
  {
    title: "Sendleaf",
    thumbnail: "/projects/sendleaf-cover.webp",
    blurb: "An AI paralegal for immigration law firms.",
    slug: null,
    category: "legal · ai",
    description:
      "An AI paralegal for immigration law firms.",
    tags: ["ai", "legal tech"],
    githubUrl: null,
    liveUrl: "https://www.sendleaf.co/",
  },
  {
    title: "Pilcrow",
    thumbnail: "/projects/pilcrow-cover.webp",
    featured: true,
    blurb: "Transcribe and summarize calls on your Mac, offline.",
    slug: null,
    category: "macos · productivity",
    description:
      "A Mac menu-bar app that transcribes your calls on-device and writes the summary and action items when they end. Nothing leaves your computer.",
    tags: ["macos", "on-device ai", "apple intelligence"],
    githubUrl: null,
    liveUrl: "https://pilcrownotes.com/",
  },
  {
    title: "Framer Export",
    thumbnail: "/projects/framer-export.webp",
    blurb: "Export a Framer site to GitHub or a ZIP file.",
    slug: null,
    category: "developer tool",
    description:
      "Exports published Framer sites to private GitHub repositories and self-hostable ZIP files.",
    tags: ["next.js", "typescript", "github oauth", "web extraction"],
    githubUrl: null,
    liveUrl: "https://www.framerextract.com/",
  },
  {
    title: "AutoFoundry",
    thumbnail: "/projects/autofoundry-cover.webp",
    blurb: "AI agents that test demand and launch companies.",
    slug: null,
    category: "ai agents · hackathon",
    description:
      "An autonomous company factory run by agents. They find demand, start companies, fund what works and kill what doesn't. Built with Mateo Pedro at the Naïve hackathon.",
    tags: ["next.js", "typescript", "postgres", "naïve sdk"],
    githubUrl: "https://github.com/MateoPedro/autofoundry",
    liveUrl: "https://foundry-p2jr2103s9ve.vercel.app/",
  },
  {
    title: "CoTeacher AI",
    thumbnail: "/projects/coteacher-ai-cover.webp",
    slug: "coteacher-ai",
    category: "ai · full-stack",
    description:
      "Full-stack RAG platform: instructors upload course materials, students chat with a course-specific AI. Multi-role auth, vector search, streaming responses.",
    tags: ["next.js", "typescript", "supabase", "openai"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "SlidesDesk",
    thumbnail: "/projects/slidesdesk-cover.webp",
    slug: null,
    category: "ai tooling",
    description:
      "Turns long briefs into structured presentation outlines using AI. FastAPI backend with Pydantic validation, React frontend with inline editing.",
    tags: ["python", "fastapi", "react", "openai"],
    githubUrl: "https://github.com/Felomondi/slidesdeck-frontend",
    liveUrl: "https://slidesdeck.vercel.app/",
  },
];

// A project with a website always opens that website; only projects without one get a page here.
export function projectHref(project: Project): string | null {
  if (project.liveUrl) return project.liveUrl;
  if (project.slug) return `/projects/${project.slug}`;
  return project.githubUrl;
}

export function siteLabel(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return host.endsWith(".vercel.app") ? "Live demo" : host;
}
