import Link from "next/link";
import { AlgorithmSandbox } from "@/components/home/AlgorithmSandbox";
import { SakuraLogo } from "@/components/icons/SakuraLogo";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { getSiteData } from "@/lib/content";
import { featuredProjects } from "@/lib/featured-projects";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, posts } = await getSiteData();
  const latestPost = posts[0];

  return (
    <main className="space-y-12 pb-14 sm:space-y-16">
      <section aria-labelledby="intro" className="relative isolate overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/90 px-6 py-8 sm:px-10 sm:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-6 top-5 -z-10 size-40 rotate-12 text-rose-400 opacity-10 sm:right-6 sm:size-56">
          <SakuraLogo className="size-full" />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-rose-300">Build notes · Bengaluru</p>
        <h1 id="intro" className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">{profile.headline}</h1>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-zinc-200 sm:text-lg">{profile.subheadline}</p>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">{profile.bio}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/projects" className="inline-flex min-h-11 items-center rounded-lg bg-rose-200 px-4 text-sm font-semibold text-zinc-950 hover:bg-rose-100">
            View projects <span aria-hidden="true" className="ml-2">→</span>
          </Link>
          <a href={profile.github} className="inline-flex min-h-11 items-center rounded-lg border border-zinc-700 px-4 text-sm font-medium text-zinc-100 hover:border-zinc-400">GitHub</a>
        </div>
      </section>

      <section aria-labelledby="work" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="work" className="text-2xl font-semibold tracking-tight text-zinc-100">Selected work</h2>
          <Link href="/projects" className="text-sm text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-white">All projects</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project, index) => <FeaturedProjectCard key={project.slug} project={project} number={index + 1} />)}
        </div>
      </section>

      {latestPost && (
        <section aria-labelledby="writing" className="space-y-3 border-t border-zinc-800 pt-7">
          <h2 id="writing" className="text-2xl font-semibold tracking-tight text-zinc-100">From the blog</h2>
          <p className="font-mono text-xs text-zinc-400">{latestPost.category} · {latestPost.date}</p>
          <Link href={`/blog/${latestPost.slug}`} className="inline-block font-medium text-rose-300 hover:text-rose-200">{latestPost.title} <span aria-hidden="true">→</span></Link>
          <p className="max-w-lg text-sm leading-relaxed text-zinc-300">{latestPost.description}</p>
        </section>
      )}

      <section aria-labelledby="contact" className="border-t border-zinc-800 pt-7">
        <h2 id="contact" className="text-2xl font-semibold tracking-tight text-zinc-100">Say hello</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">I’m happy to talk about internship opportunities and student projects.</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-rose-300">
          <a className="break-all underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.linkedin && <a className="underline-offset-4 hover:underline" href={profile.linkedin}>LinkedIn</a>}
        </div>
      </section>

      <section aria-labelledby="lab" className="space-y-4 border-t border-zinc-800 pt-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-rose-300">Lab / 01</p>
          <h2 id="lab" className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">A shortest-path experiment</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-300">Find the shortest path across a grid. Since every step has the same cost, a breadth-first search gives the same result as Dijkstra.</p>
        </div>
        <AlgorithmSandbox />
      </section>
    </main>
  );
}
