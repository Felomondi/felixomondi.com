"use client";

import { useSyncExternalStore } from "react";

const COUNT = 14;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function scrollRange() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function activeTick() {
  const range = scrollRange();
  return range <= 0 ? -1 : Math.round((window.scrollY / range) * (COUNT - 1));
}

function jumpTo(index: number) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: (index / (COUNT - 1)) * scrollRange(), behavior: reduceMotion ? "auto" : "smooth" });
}

export default function Ticks() {
  const active = useSyncExternalStore(subscribe, activeTick, () => -1);
  if (active < 0) return null;

  return (
    <div className="ticks" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <button key={i} type="button" tabIndex={-1} data-on={i === active ? "" : undefined} onClick={() => jumpTo(i)}>
          <span />
        </button>
      ))}
    </div>
  );
}
