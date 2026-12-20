"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname() || "/";
  const admin = pathname.startsWith("/admin");

  return (
    <header className="gallery-nav">
      <Link href="/" aria-label="Signal Archive by Samarth Patil, home" className="gallery-mark">
        <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="16" cy="16" r="13" />
          <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-45 16 16)" />
          <circle cx="16" cy="16" r="2" fill="currentColor" />
        </svg>
        <span>Signal Archive</span>
      </Link>
      {admin ? (
        <Link href="/">← View site</Link>
      ) : (
        <nav aria-label="Main navigation">
          {links.map(({ href, name }) => {
            const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
            return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{name}</Link>;
          })}
        </nav>
      )}
    </header>
  );
}
