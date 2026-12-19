import type { Metadata } from "next";
import { getSiteData } from "@/lib/content";
import { PhysicsLanyard } from "@/components/contact/PhysicsLanyard";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon, InstagramIcon } from "@/components/icons/SocialIcons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Samarth Patil or find him on LinkedIn and GitHub.",
};

export default async function ContactPage() {
  const { profile } = await getSiteData();

  const contacts = [
    {
      title: "Direct Email",
      handle: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      sub: "Primary inbox for software engineering roles & partnerships",
    },
    {
      title: "LinkedIn",
      handle: "in/samarth-raghuram-patil",
      href: profile.linkedin || "https://in.linkedin.com/in/samarth-raghuram-patil-835596361",
      icon: LinkedinIcon,
      sub: "Professional profile",
    },
    {
      title: "X (Twitter)",
      handle: "@lostemperor_08",
      href: profile.x || "https://x.com/lostemperor_08",
      icon: XIcon,
      sub: "Short updates and links",
    },
    {
      title: "GitHub",
      handle: "git/LostEmperor08",
      href: profile.github || "https://github.com/LostEmperor08",
      icon: GithubIcon,
      sub: "Source repositories, algorithms & commits",
    },
  ];

  return (
    <main className="pb-20 space-y-10">
      <header className="border-b border-zinc-800/80 pb-6 space-y-2">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-rose-300">Build notes / Contact</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">Get in touch</h1>
        <p className="mt-3 leading-relaxed text-zinc-300">For internships, student projects, or a quick hello, email is the easiest way to reach me.</p>
      </header>

      {/* Direct Verified Connection Channels */}
      <section className="space-y-4 pt-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
          Contact links
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "Direct Email" ? undefined : "_blank"}
                rel={item.title === "Direct Email" ? undefined : "noopener noreferrer"}
                className="flex flex-col justify-between p-5 rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-red-500/40 hover:bg-zinc-900/40 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-red-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white text-base group-hover:text-red-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 break-all font-mono text-xs text-zinc-400">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-zinc-400 text-xs mt-4 pt-3 border-t border-zinc-800/60">
                  {item.sub}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      <details className="rounded-xl border border-zinc-800 bg-zinc-950/70">
        <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-zinc-200">Try the original interactive contact card</summary>
        <div className="max-w-sm p-4"><PhysicsLanyard /></div>
      </details>
    </main>
  );
}
