"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NAV = [
  { label: "Home", href: "/", key: "h" },
  { label: "Projects", href: "/projects", key: "p" },
  { label: "Writing", href: "/blog", key: "w" },
  { label: "Experience", href: "/experience", key: "e" },
  { label: "Contact", href: "/contact", key: "c" },
];

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="pill nav" aria-label="Main">
      {NAV.map(({ label, href }) => (
        <Fragment key={href}>
          {href === "/contact" && <span className="pill-sep" aria-hidden="true" />}
          <Link href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined}>
            {label}
          </Link>
        </Fragment>
      ))}
    </nav>
  );
}
