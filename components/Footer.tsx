import Link from "next/link";
import Shortcuts from "@/components/Shortcuts";

export default function Footer() {
  return (
    <footer>
      <div className="band" aria-hidden="true" />
      <div className="site-footer hline">
        <nav aria-label="Footer">
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Writing</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Shortcuts />
        <span>© {new Date().getFullYear()} Felix Omondi</span>
      </div>
      <div className="footer-pad" />
    </footer>
  );
}
