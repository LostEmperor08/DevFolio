import Link from "next/link";
import type { FeaturedProject } from "@/lib/featured-projects";

export function FeaturedProjectCard({ project, number }: { project: FeaturedProject; number: number }) {
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-6">
      <p className="font-mono text-xs leading-relaxed text-zinc-400">
        <span aria-hidden="true" className="mr-2 text-rose-400">{String(number).padStart(2, "0")}</span>
        {project.context}
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-100">
        <Link href={`/projects/${project.slug}`} className="hover:text-rose-300">{project.title}</Link>
      </h3>
      <p className="mb-4 mt-2 text-sm leading-relaxed text-zinc-300">{project.summary}</p>
      <ul aria-label="Technologies" className="mb-5 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <li key={technology} className="rounded-md bg-zinc-900 px-2 py-1 text-xs text-zinc-300">{technology}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-800 pt-3 text-sm">
        <Link href={`/projects/${project.slug}`} aria-label={`Case study: ${project.title}`} className="py-1 font-medium text-rose-300 hover:text-rose-200">
          Case study <span aria-hidden="true">→</span>
        </Link>
        <a href={project.repository} aria-label={`Source code: ${project.title}`} className="py-1 text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-white">Source code</a>
      </div>
    </article>
  );
}
