import type { Metadata } from "next";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectXRayCard } from "@/components/projects/ProjectXRayCard";
import { getSiteData } from "@/lib/content";
import { featuredProjects } from "@/lib/featured-projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hackathon builds and architecture experiments from Samarth Patil.",
};

export default async function ProjectsPage() {
  const { projects = [] } = await getSiteData();

  return (
    <main className="space-y-9 pb-16">
      <header className="space-y-3 border-b border-zinc-800 pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-rose-300">Build notes / Projects</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">Projects</h1>
        <p className="max-w-lg leading-relaxed text-zinc-300">Team builds with source code, plus a few ideas I’ve explored through simulations.</p>
      </header>
      <section aria-labelledby="featured" className="space-y-4">
        <h2 id="featured" className="text-2xl font-semibold tracking-tight text-zinc-100">Selected work</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project, index) => <FeaturedProjectCard key={project.slug} project={project} number={index + 1} />)}
        </div>
      </section>
      {projects.length > 0 && (
        <section aria-labelledby="concepts" className="space-y-4 border-t border-zinc-800 pt-7">
          <h2 id="concepts" className="text-2xl font-semibold tracking-tight text-zinc-100">Architecture concepts</h2>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-300">Design sketches with scripted walkthroughs. These demos do not run a backend or report measured performance.</p>
          {projects.map((project) => (
            <details key={project.slug} className="rounded-xl border border-zinc-800 bg-zinc-950/70">
              <summary className="cursor-pointer px-4 py-3 font-medium text-zinc-100 hover:text-rose-300">{project.title}</summary>
              <ProjectXRayCard project={project} />
            </details>
          ))}
        </section>
      )}
    </main>
  );
}
