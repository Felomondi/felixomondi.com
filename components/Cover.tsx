import Image from "next/image";

function hashString(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h * 31 + value.charCodeAt(i)) >>> 0;
  }
  return h;
}

function meshGradient(slug: string): string {
  const h = hashString(slug);
  const p = (shift: number, min: number, max: number) => min + ((h >>> shift) % (max - min));
  return [
    `radial-gradient(ellipse 55% 60% at ${p(0, 6, 30)}% ${p(3, 4, 26)}%, #f1f1f1 0%, #f1f1f1 18%, transparent 100%)`,
    `radial-gradient(ellipse 50% 70% at ${p(6, 70, 96)}% ${p(9, 4, 30)}%, #0c0c0c 0%, #0c0c0c 15%, transparent 100%)`,
    `radial-gradient(ellipse 45% 50% at ${p(12, 40, 62)}% ${p(15, 34, 58)}%, #8f8f8f 0%, transparent 100%)`,
    `radial-gradient(ellipse 60% 55% at ${p(18, 66, 96)}% ${p(21, 72, 98)}%, #ededed 0%, #ededed 14%, transparent 100%)`,
    `radial-gradient(ellipse 60% 65% at ${p(24, 2, 28)}% ${p(27, 70, 98)}%, #080808 0%, #080808 20%, transparent 100%)`,
    `radial-gradient(ellipse 30% 40% at ${p(5, 44, 66)}% ${p(11, 78, 98)}%, #d6d6d6 0%, transparent 100%)`,
    `linear-gradient(${115 + (h % 50)}deg, #e9e9e9 0%, #3a3a3a 55%, #111111 100%)`,
  ].join(", ");
}

export default function Cover({
  slug,
  cover,
  className,
}: {
  slug: string;
  cover?: string;
  className?: string;
}) {
  if (cover === "none") return null;

  if (cover) {
    return (
      <span className={className} style={{ position: "relative", display: "block" }}>
        <Image src={cover} alt="" fill unoptimized style={{ objectFit: "cover" }} />
      </span>
    );
  }

  return (
    <span
      className={`${className ?? ""} cover-gen`.trim()}
      aria-hidden="true"
      style={{ display: "block", "--mesh": meshGradient(slug) } as React.CSSProperties}
    />
  );
}
