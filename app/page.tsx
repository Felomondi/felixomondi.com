import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import Cover from "@/components/Cover";

const building = projects.filter((project) => project.blurb);

const work = [
  { company: "TopMarksPrep", role: "Founding Engineer", date: "2026–Present", logo: "/logos/topmarksprep.png" },
  { company: "Morgan Stanley", role: "Software Engineer Intern", date: "2025", logo: "/logos/morgan-stanley.png" },
  { company: "LunchBox", role: "Co-Founder", date: "2025" },
  { company: "Amazon", role: "Software Engineer Intern", date: "2024", logo: "/logos/amazon.png" },
  { company: "SEO", role: "Tech Developer Intern", date: "2024", logo: "/logos/seo.png" },
];

const elsewhere = [
  { label: "Email", handle: "felomondi2@gmail.com", href: "mailto:felomondi2@gmail.com", logo: "/logos/mail.svg" },
  { label: "GitHub", handle: "Felomondi", href: "https://github.com/Felomondi", logo: "/logos/github.svg" },
  { label: "LinkedIn", handle: "felomondi", href: "https://www.linkedin.com/in/felomondi/", logo: "/logos/linkedin.svg" },
];

function Logo({ src, name, dark, bare }: { src?: string; name: string; dark?: boolean; bare?: boolean }) {
  if (!src) {
    return (
      <span className={dark ? "logo logo-dark" : "logo"} aria-hidden="true">
        {name[0]}
      </span>
    );
  }
  return (
    <span className={bare ? "logo logo-bare" : "logo logo-img"} aria-hidden="true">
      <Image src={src} alt="" width={18} height={18} unoptimized />
    </span>
  );
}

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;
const external = { target: "_blank", rel: "noopener noreferrer" };

export default function HomePage() {
  const [first, ...rest] = getAllPosts();

  return (
    <div className="col">
      <div className="home">
        <div className="home-main">
          <section className="intro" data-enter style={delay(1)}>
            <h1 className="hero">
              Hi, I’m <a href="https://www.linkedin.com/in/felomondi/" {...external}>Felix Omondi</a>.
              I build software across the stack, from the systems behind AI agents to the interfaces
              people use every day.
            </h1>
            <div className="bio">
              <p>
                I’m the founding engineer at TopMarksPrep. I’m exploring better ways to build
                multiplayer agents and researching agent safety and infrastructure.
              </p>
              <p>
                I studied computer science and mathematics at Vassar College and interned at
                Morgan Stanley and Amazon.
              </p>
              <nav className="intro-links" aria-label="Contact and profiles">
                {elsewhere.map(({ label, href }) => (
                  <a key={label} href={href} {...(href.startsWith("https:") ? external : {})}>
                    {label} <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>
          </section>

          <section className="section" data-enter style={delay(2)}>
            <h2 className="label">Building</h2>
            <div>
              <ul className="list">
                {building.map(({ title, blurb, logo, slug, liveUrl }) => {
                  const href = slug ? `/projects/${slug}` : liveUrl;
                  if (!href) return null;
                  return (
                    <li key={title}>
                      <Link href={href} {...(slug ? {} : external)} className="row">
                        <Logo src={logo} name={title} dark />
                        <span className="name">{title}</span>
                        <span className="role">{blurb}</span>
                        <span className="arrow" aria-hidden="true">{slug ? "→" : "↗"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/projects" className="more">
                All projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section className="section" data-enter style={delay(3)}>
            <h2 className="label">Work</h2>
            <div>
              <ul className="list">
                {work.map((w) => (
                  <li key={`${w.company}-${w.role}`}>
                    <Link href="/experience" className="row">
                      <Logo src={w.logo} name={w.company} />
                      <span className="name">{w.company}</span>
                      <span className="role">{w.role}</span>
                      <span className="num">{w.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/experience" className="more">
                Full experience <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section className="section section-late" data-enter style={delay(4)}>
            <h2 className="label">Education</h2>
            <ul className="list">
              <li>
                <a href="https://www.vassar.edu/" {...external} className="row">
                  <Logo src="/logos/vassar.png" name="Vassar College" />
                  <span className="name">Vassar College</span>
                  <span className="role">B.A. Computer Science &amp; Mathematics</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </section>

          <section className="section section-late" data-enter style={delay(5)}>
            <h2 className="label">Elsewhere</h2>
            <ul className="list">
              {elsewhere.map((s) => (
                <li key={s.label}>
                  <a href={s.href} {...external} className="row row-link" aria-label={`${s.label}: ${s.handle}`}>
                    <Logo src={s.logo} name={s.label} bare />
                    <span className="role handle">{s.handle}</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="home-aside" data-enter style={delay(2)}>
          <div className="rail-head">
            <h2 className="rail-label">Writing</h2>
            {first && (
              <Link href="/blog" className="rail-more">
                All writing <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          {first ? (
            <>
              <Link href={`/blog/${first.slug}`} className="feature-card">
                <Cover slug={first.slug} cover={first.cover || undefined} className="feature-cover" />
                <span className="feature-title">{first.title}</span>
                <span className="feature-excerpt">{first.summary}</span>
                <span className="feature-date">{first.dateDisplay}</span>
              </Link>
              {rest.length > 0 && (
                <div className="rail-list">
                  {rest.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="rail-row">
                      <span className="rail-row-title">{p.title}</span>
                      <span className="rail-row-date">{p.dateDisplay}</span>
                      <span className="rail-row-summary">{p.summary}</span>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="feed-empty">Coming soon.</p>
          )}
          <section className="research">
            <h2 className="rail-label">Research</h2>
            <p>
              When two people share an agent, whose permission does it need to act?
            </p>
            <p>
              Imagine a teammate asks an agent to change a shared budget. If another
              agent carries out the change, how can we tell who approved it and
              whether that approval still applies?
            </p>
            <Link href="/projects/relynt" className="more">
              How Relynt checks permissions <span aria-hidden="true">→</span>
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
