import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const studies = [
  {
    slug: "remi",
    headline: "Who should do the math?",
    intro: "“How much did I spend on coffee this week?” sounds like one question. Remi has to interpret what counts as coffee, work out when the week started, and add up the right expenses.",
    images: [
      { src: "remi", width: 580, height: 1232, alt: "Remi’s daily expense list and voice input button" },
      { src: "remi-summary", width: 580, height: 1232, alt: "Weekly spending in Remi, grouped by category" },
    ],
    caption: "The same expenses appear in the daily log and the weekly breakdown.",
    sections: [
      {
        title: "Two ways in, one way to save",
        body: "A voice recording and a receipt scan can describe the same purchase. Both produce editable drafts. A shared save step checks for a positive amount, matches the category, and writes each expense to SwiftData. A correction to that logic applies to both input methods.",
      },
      {
        title: "Separate interpretation from arithmetic",
        body: "For spending questions, the model returns a structured query. Remi runs that query against the expenses on the phone and calculates every total locally. If the model is unavailable, a keyword parser can still handle familiar questions.",
      },
      {
        title: "Where an answer can still go wrong",
        body: "The arithmetic can be exact and the answer can still be wrong. A coffee purchase filed under groceries might disappear from a café total. That’s why the ability to inspect and correct an entry matters as much as the speed of recording it.",
      },
    ],
  },
  {
    slug: "relynt",
    headline: "When should an agent stop and ask?",
    intro: "Consider a support agent that can issue refunds. A $12 refund might be routine. A $1,200 refund deserves a second look. Giving the agent a single permission to issue refunds treats those requests alike.",
    images: [
      { src: "relynt", width: 1600, height: 867, alt: "Relynt dashboard showing allowed and denied CRM updates and pending approvals" },
    ],
    caption: "Relynt records decisions for individual actions. The same agent can receive different decisions on successive requests.",
    sections: [
      {
        title: "Put the check before the write",
        body: "Relynt evaluates a proposed action against rules maintained separately from the agent. The integration waits for a decision before calling the tool. That ordering matters. Once a refund has gone through, even a perfect activity log can only explain what happened.",
      },
      {
        title: "Give ambiguous requests a third outcome",
        body: "A policy could allow refunds below $50, send larger ones to a reviewer in Slack, and block changes to payroll outright. Escalation keeps routine work moving while giving a person control over the exceptions.",
      },
      {
        title: "Account for the wait",
        body: "Every check adds time to the agent’s loop. The policy decision takes under 40 ms in Relynt. A human approval can take much longer. Recording the reason for each decision helps distinguish a request waiting for a reviewer from one that a rule rejected.",
      },
    ],
  },
  {
    slug: "pilcrow",
    headline: "What happens when only the summary succeeds?",
    intro: "A meeting ends. The transcript is ready, the summary looks good, and then the app fails to extract the action items. How much work should you have to repeat?",
    images: [
      { src: "pilcrow", width: 1200, height: 630, alt: "Pilcrow website preview of a launch planning meeting with notes and assigned tasks" },
    ],
    caption: "Pilcrow’s website preview shows the summary and tasks together in one meeting note.",
    sections: [
      {
        title: "Keep the meeting on the Mac",
        body: "Pilcrow transcribes the call locally and uses on-device intelligence for the follow-up. That keeps the conversation on the Mac, but model availability depends on the machine. A meeting with no transcript needs a different recovery path from one where the model is unavailable.",
      },
      {
        title: "Save the summary first",
        body: "Pilcrow saves the summary before extracting action items. If extraction fails, the meeting keeps its summary and the app can retry just the missing tasks. The user can keep reading while that work finishes.",
      },
      {
        title: "Make partial success visible",
        body: "A single failed state would be simpler to implement. It would also hide which parts of the meeting are safe to use. Tracking each stage separately lets the app offer a specific retry and avoids rewriting notes the user has already read.",
      },
    ],
  },
];

export function CaseStudy({ study }: { study: (typeof studies)[number] }) {
  const project = projects.find((item) => item.slug === study.slug)!;
  return (
    <article className="col page">
      <p className="post-meta">
        <Link href="/projects" className="crumb">Projects</Link>
        <span aria-hidden="true">/</span>
        {project.title}
      </p>
      <h1 className="post-title">{study.headline}</h1>
      <div className="prose mt-6">
        <p>{study.intro}</p>
        <figure>
          <div className="study-images">
            {study.images.map(({ src, width, height, alt }) => (
              <Image key={src} src={`/projects/${src}.webp`} alt={alt}
                width={width} height={height} unoptimized />
            ))}
          </div>
          <figcaption className="mt-3 text-sm">{study.caption}</figcaption>
        </figure>
        {study.sections.map(({ title, body }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {study.slug === "relynt" && (
          <p><Link href="/blog/permission-layer-is-the-missing-piece">Read the essay on agent permissions</Link></p>
        )}
        {project.liveUrl && (
          <p><a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit {project.title} ↗</a></p>
        )}
      </div>
    </article>
  );
}
