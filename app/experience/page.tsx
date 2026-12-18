import { SectionHead } from "@/components/Preview";

const experiences = [
  {
    role: "Founding Engineer",
    company: "TopMarksPrep",
    date: "Apr 2026 - Present",
    location: "Remote",
    description: {
      points: [
        "Building production AI features end-to-end on a Next.js and Node/Python stack with Anthropic Claude integration, including AI grading and practice problem generation for test prep students.",
        "Designed structured prompting and output validation pipelines that catch malformed model outputs before they reach students, including rubric-based grading calibrated against reference student responses.",
        "Own full-stack feature delivery from database schema and API design through React UI, shipping features that students rely on for high-stakes exam preparation.",
      ],
    },
    skills: ["next.js", "node", "python", "claude", "react"],
  },
  {
    role: "Software Engineer Intern",
    company: "Morgan Stanley",
    date: "Jun - Aug 2025",
    location: "New York, NY",
    description: {
      points: [
        "Built a Python lineage/telemetry tool that traced records end-to-end through the ETL data-quality pipeline, pinpointing failures to the exact stage and rule.",
        "Developed a rule-analytics service that surfaced pass/fail rates, trend deltas, and a standardized failure taxonomy, with stakeholder-ready dashboards/exports.",
        "Designed dashboards with Prometheus and Grafana to visualize process flows and rule performance, streamlining debugging.",
      ],
    },
    skills: ["python", "sql", "prometheus", "grafana", "opentelemetry"],
  },
  {
    role: "Co-Founder",
    company: "LunchBox",
    date: "Jan - Aug 2025",
    location: "",
    description: {
      points: [
        "Co-founded LunchBox, a restaurant reviewing app for recording, rating, and sharing dining experiences.",
        "Developed and implemented 7+ core features, including search, view profiles, post reviews, add restaurants, and user authentication.",
        "Utilized Firebase for data persistence and account authentication, managing 100+ user accounts securely.",
      ],
    },
    skills: ["firebase", "react", "javascript"],
  },
  {
    role: "Software Engineer Intern",
    company: "Amazon",
    date: "May - Aug 2024",
    location: "Seattle, WA",
    description: {
      points: [
        "Shipped new Android Alexa features in Java and iterated via A/B tests and performance tuning, increasing engagement with core flows by 15%.",
        "Translated Figma specs into accessible, production-quality UI; partnered with PM/design to refine interactions, ensure localization, and instrument analytics.",
        "Built reusable UI components and patterns, reducing follow-on implementation time by ~20% and improving reliability with unit/UI tests and CI checks.",
      ],
    },
    skills: ["java", "android"],
  },
  {
    role: "Tech Developer Intern",
    company: "Sponsors For Educational Opportunities",
    date: "Jun - Aug 2024",
    location: "Remote",
    description: {
      points: [
        "Built a full-stack book reviewing and rating app using SQL, Python (Flask), and React.",
        "Performed API development, integration, and systems testing.",
      ],
    },
    skills: ["python", "mysql", "react", "flask"],
  },
];

export default function ExperiencePage() {
  return (
    <div data-enter style={{ "--i": 1 } as React.CSSProperties}>
      <div className="page-head">
        <SectionHead as="h1" title="Experience" soft="& Internships">
          <span className="tabs num">{experiences.length} roles</span>
        </SectionHead>
        <p className="lede">Where I&apos;ve worked and what I&apos;ve done.</p>
      </div>

      <div className="page-grid">
        {experiences.map((exp) => (
          <article key={`${exp.company}-${exp.role}`} className="exp">
            <div className="exp-line">
              <h2 className="nm">{exp.company}</h2>
              <span className="rl">{exp.role}</span>
              <span className="lead" aria-hidden="true" />
              <span className="dt num">{exp.date}</span>
            </div>
            {exp.location && <p className="exp-where num">{exp.location}</p>}
            <ul className="exp-points">
              {exp.description.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="exp-skills num">{exp.skills.join(" · ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
