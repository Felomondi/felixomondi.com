import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import Cover from "@/components/Cover";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";
import { MoreBar, SectionHead, topicsFrom } from "@/components/Preview";

const featuredProjects = projects.filter((p) => p.featured);
const otherProjects = projects.filter((p) => !p.featured);
const relynt = projects.find((p) => p.title === "Relynt");
const FEATURED_POSTS = 2;

const work = [
  { company: "TopMarksPrep", role: "Founding Engineer", date: "2026–now", logo: "/logos/topmarksprep.png" },
  { company: "Morgan Stanley", role: "Software Engineer Intern", date: "2025", logo: "/logos/morgan-stanley.png" },
  { company: "LunchBox", role: "Co-Founder", date: "2025" },
  { company: "Amazon", role: "Software Engineer Intern", date: "2024", logo: "/logos/amazon.png" },
  { company: "SEO", role: "Tech Developer Intern", date: "2024", logo: "/logos/seo.png" },
];

const elsewhere = [
  { label: "Email", handle: "felomondi2@gmail.com", href: "mailto:felomondi2@gmail.com", logo: "/logos/mail.svg", invert: true },
  { label: "GitHub", handle: "Felomondi", href: "https://github.com/Felomondi", logo: "/logos/github.svg", invert: true },
  { label: "LinkedIn", handle: "felomondi", href: "https://www.linkedin.com/in/felomondi/", logo: "/logos/linkedin.svg" },
];

const external = { target: "_blank", rel: "noopener noreferrer" };
const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Logo({ src, name }: { src?: string; name: string }) {
  if (!src) {
    return (
      <span className="logo" aria-hidden="true">
        {name[0]}
      </span>
    );
  }
  return (
    <span className="logo logo-img" aria-hidden="true">
      <Image src={src} alt="" width={18} height={18} unoptimized />
    </span>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPosts = posts.slice(0, FEATURED_POSTS);
  const otherPosts = posts.slice(FEATURED_POSTS);
  const barPosts = otherPosts.length > 0 ? otherPosts : posts;

  return (
    <>
      <section className="hero" data-enter style={delay(1)}>
        <h1 className="name-row hline">
          Felix Omondi
          <span className="slash" aria-hidden="true">/</span>
          <span className="soft">Founding Engineer, TopMarksPrep</span>
          <span className="slash" aria-hidden="true">/</span>
          <span className="soft">SF</span>
        </h1>
        <p className="lede">
          Hi, I’m <a href="https://www.linkedin.com/in/felomondi/" {...external} className="dl">Felix Omondi</a>.
          I build software across the stack, from the systems behind AI agents to the interfaces people use
          every day.
        </p>
        <p className="lede">
          I’m the founding engineer at TopMarksPrep. I’m exploring better ways to build multiplayer agents and
          researching agent safety and infrastructure.
        </p>
        <p className="lede">
          I studied computer science and mathematics at Vassar College and interned at Morgan Stanley and Amazon.
        </p>
        <nav className="links" aria-label="Contact and profiles">
          {elsewhere.map(({ label, href }) => (
            <span key={label}>
              <a href={href} className="dl" {...(href.startsWith("https:") ? external : {})}>
                {label}
              </a>
              <span className="arr" aria-hidden="true">↗</span>
            </span>
          ))}
        </nav>
      </section>

      <section className="section" data-enter style={delay(2)}>
        <SectionHead title="Projects" soft="& Products">
          <span className="tabs">
            <b>Featured</b>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="dl dl-soft">All {projects.length}</Link>
          </span>
        </SectionHead>
        <div className="cards">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} preview />
          ))}
        </div>
        <MoreBar
          thumbs={otherProjects.map((p) => (
            <span key={p.title}>
              <Image src={p.thumbnail} alt="" fill sizes="52px" unoptimized />
            </span>
          ))}
          title={`+${otherProjects.length} more projects`}
          topics={topicsFrom(otherProjects.map((p) => [p.category.split(" · ")[0]]))}
          href="/projects"
          action={`See all ${projects.length} projects`}
        />
      </section>

      {posts.length > 0 && (
        <section className="section" data-enter style={delay(3)}>
          <SectionHead title="Writing" soft="& Notes">
            <span className="tabs">
              <b>Featured</b>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="dl dl-soft">All writing</Link>
            </span>
          </SectionHead>
          <div className="cards cards-two">
            {featuredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <MoreBar
            thumbs={barPosts.map((p) => (
              <span key={p.slug}>
                <Cover slug={p.slug} cover={p.cover && p.cover !== "none" ? p.cover : undefined} className="cover-fill" />
              </span>
            ))}
            title={
              otherPosts.length > 0
                ? `+${otherPosts.length} more ${otherPosts.length === 1 ? "post" : "posts"}`
                : `${posts.length} ${posts.length === 1 ? "post" : "posts"}`
            }
            topics={topicsFrom(posts.map((p) => p.tags))}
            href="/blog"
            action="Read all writing"
          />
        </section>
      )}

      <section className="section" data-enter style={delay(4)}>
        <SectionHead title="Work" soft="& Internships">
          <Link href="/experience" className="tabs dl">Full experience</Link>
        </SectionHead>
        <ul className="rows">
          {work.map((w) => (
            <li key={`${w.company}-${w.role}`}>
              <Link href="/experience" className="row">
                <Logo src={w.logo} name={w.company} />
                <span className="nm">{w.company}</span>
                <span className="rl">{w.role}</span>
                <span className="lead" aria-hidden="true" />
                <span className="dt num">{w.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" data-enter style={delay(5)}>
        <SectionHead title="Research" />
        <div className="research">
          <p className="research-q">When two people share an agent, whose permission does it need to act?</p>
          <p className="research-a">
            Imagine a teammate asks an agent to change a shared budget. If another agent carries out the change,
            how can we tell who approved it and whether that approval still applies?
          </p>
          {relynt?.liveUrl && (
            <p className="links">
              <span>
                <a href={relynt.liveUrl} {...external} className="dl">How Relynt checks permissions</a>
                <span className="arr" aria-hidden="true">↗</span>
              </span>
            </p>
          )}
        </div>
      </section>

      <section className="section" data-enter style={delay(6)}>
        <SectionHead title="Education" soft="& Elsewhere" />
        <ul className="rows">
          <li>
            <a href="https://www.vassar.edu/" {...external} className="row">
              <Logo src="/logos/vassar.png" name="Vassar College" />
              <span className="nm">Vassar College</span>
              <span className="rl">B.A. Computer Science &amp; Mathematics</span>
              <span className="lead" aria-hidden="true" />
              <span className="go" aria-hidden="true">↗</span>
            </a>
          </li>
          {elsewhere.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.href.startsWith("https:") ? external : {})}
                className="row"
                aria-label={`${s.label}: ${s.handle}`}
              >
                <span className={`logo logo-bare${s.invert ? " logo-invert" : ""}`} aria-hidden="true">
                  <Image src={s.logo} alt="" width={18} height={18} unoptimized />
                </span>
                <span className="rl num">{s.handle}</span>
                <span className="lead" aria-hidden="true" />
                <span className="go" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
