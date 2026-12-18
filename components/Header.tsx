import Clock from "@/components/Clock";
import Nav from "@/components/Nav";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="top">
      <Nav />
      <div className="pill top-right">
        <p className="clock">
          San Francisco
          <Clock />
        </p>
        <span className="pill-sep clock-sep" aria-hidden="true" />
        <ThemeToggle />
      </div>
    </header>
  );
}
