import Link from "next/link";

export function SectionHead({
  title,
  soft,
  children,
  as: Heading = "h2",
}: {
  title: string;
  soft?: string;
  children?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="head hline">
      <Heading>
        {title}
        {soft && <span> {soft}</span>}
      </Heading>
      {children}
    </div>
  );
}

export function MoreBar({
  thumbs,
  title,
  topics,
  href,
  action,
}: {
  thumbs: React.ReactNode[];
  title: string;
  topics: string[];
  href: string;
  action: string;
}) {
  return (
    <div className="morebar">
      {thumbs.length > 0 && <div className="stack" aria-hidden="true">{thumbs}</div>}
      <div className="morebar-text">
        <b>{title}</b>
        {topics.length > 0 && <span className="mono">{topics.join(" · ")}</span>}
      </div>
      <Link href={href} className="cta">
        {action} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

// Picks up to `limit` distinct topics, taking one from each list in turn so every item gets a say.
export function topicsFrom(lists: string[][], limit = 3): string[] {
  const picked: string[] = [];
  for (let i = 0; picked.length < limit && lists.some((list) => i < list.length); i++) {
    for (const list of lists) {
      const topic = list[i];
      if (topic && !picked.includes(topic) && picked.length < limit) picked.push(topic);
    }
  }
  return picked;
}
