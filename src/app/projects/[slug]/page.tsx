import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/lib/featured-projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((entry) => entry.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `https://samarthpatil.com/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = featuredProjects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <main className="max-w-2xl space-y-8 pb-16">
      <Link href="/projects" className="inline-flex min-h-11 items-center text-sm text-zinc-300 hover:text-white">← All projects</Link>
      <header className="space-y-4 border-b border-zinc-800 pb-7">
        <p className="font-mono text-xs uppercase tracking-widest text-rose-300">{project.context}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">{project.title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-zinc-300">{project.summary}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.stack.map((technology) => <li key={technology} className="rounded-md border border-zinc-800 px-2 py-1 text-xs text-zinc-300">{technology}</li>)}
        </ul>
        <a href={project.repository} className="inline-flex min-h-11 items-center rounded-lg bg-rose-200 px-4 text-sm font-semibold text-zinc-950 hover:bg-rose-100">Source and setup <span className="ml-2" aria-hidden="true">→</span></a>
      </header>

      {[
        ["What the team built", project.workflow],
        ["Design decision", project.tradeoff],
        ["Limitations and credits", project.limitations],
      ].map(([title, content]) => (
        <section key={title}>
          <h2 className="text-xl font-semibold tracking-tight text-zinc-100">{title}</h2>
          <p className="mt-2 max-w-xl leading-relaxed text-zinc-300">{content}</p>
        </section>
      ))}
    </main>
  );
}
