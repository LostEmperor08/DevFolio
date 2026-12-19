"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SakuraLogo } from "@/components/icons/SakuraLogo";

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
    <header className="my-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-zinc-800 pb-2 sm:my-5">
      <Link href="/" aria-label="Samarth Patil, home" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-100 hover:text-rose-300">
        <span aria-hidden="true" className="size-7"><SakuraLogo className="size-full" glow={false} /></span>
        <span className="hidden min-[420px]:inline">Samarth Patil</span>
      </Link>
      {admin ? (
        <Link href="/" className="text-sm text-zinc-300 hover:text-white">← View site</Link>
      ) : (
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-3 sm:gap-x-5">
          {links.map(({ href, name }) => {
            const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`inline-flex min-h-11 items-center text-sm ${active ? "font-semibold text-rose-300" : "text-zinc-300 hover:text-white"}`}>
                {name}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
