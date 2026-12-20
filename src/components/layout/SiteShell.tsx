"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const gallery = path === "/" || path === "/projects" || path.startsWith("/projects/");
  return (
    <div className={gallery ? "gallery-shell" : "gallery-shell gallery-shell--narrow"}>
      <div>
        <Navbar />
        {children}
      </div>
      <Footer />
    </div>
  );
}
