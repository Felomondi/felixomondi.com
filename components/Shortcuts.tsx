"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { NAV } from "@/components/Nav";
import { toggleTheme } from "@/lib/theme";

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

export default function Shortcuts() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || isTyping(e.target)) return;
      if (e.key === "Escape") return setOpen(false);
      if (e.key === "?") return setOpen((o) => !o);
      if (e.key === "t") return toggleTheme();
      const item = NAV.find(({ key }) => key === e.key);
      if (item) {
        setOpen(false);
        router.push(item.href);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [router]);

  return (
    <div ref={root}>
      <button type="button" className="hint" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        Press <kbd>?</kbd> for shortcuts
      </button>
      {open && (
        <div className="shortcuts" role="dialog" aria-label="Keyboard shortcuts">
          <div className="shortcuts-head">
            <span>Shortcuts</span>
            <button type="button" className="hint" onClick={() => setOpen(false)}>
              <kbd>esc</kbd>
            </button>
          </div>
          <ul>
            {NAV.map(({ label, key }) => (
              <li key={key}>
                {label} <kbd>{key}</kbd>
              </li>
            ))}
            <li>
              Light or dark <kbd>t</kbd>
            </li>
            <li>
              This list <kbd>?</kbd>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
