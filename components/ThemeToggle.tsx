"use client";

import { useSyncExternalStore } from "react";
import { currentTheme, subscribeTheme, toggleTheme } from "@/lib/theme";

function Sun({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 1.5v1.4M8 13.1v1.4M1.5 8h1.4M13.1 8h1.4M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
    </svg>
  );
}

function Moon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.3 9.7A5.7 5.7 0 0 1 6.3 2.7a5.7 5.7 0 1 0 7 7Z" />
    </svg>
  );
}

// The knob's position and icons follow data-theme in CSS, so the switch is right before hydration.
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => null);

  return (
    <button type="button" role="switch" className="theme" aria-label="Dark mode" aria-checked={theme === "dark"} onClick={toggleTheme}>
      <Sun className="theme-hint theme-hint-sun" />
      <Moon className="theme-hint theme-hint-moon" />
      <span className="theme-knob" aria-hidden="true">
        <Sun className="knob-sun" />
        <Moon className="knob-moon" />
      </span>
    </button>
  );
}
