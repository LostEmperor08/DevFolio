import type { Metadata } from "next";
import { SignalExhibits } from "@/components/signal/SignalExhibits";
import styles from "@/components/signal/signal.module.css";
import { ProjectXRayCard } from "@/components/projects/ProjectXRayCard";
import { getSiteData } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hackathon builds and architecture experiments from Samarth Patil.",
};

export default async function ProjectsPage() {
  const { projects = [] } = await getSiteData();

  return (
    <main className={styles.archive}>
      <div className={styles.section}>
        <header className="space-y-3 pb-8">
          <p className={styles.label}>Signal Archive / Project index</p>
          <h1 className={styles.caseTitle}>Project index.</h1>
          <p className={styles.caseSummary}>Team builds with source code, plus a few ideas I’ve explored through simulations.</p>
        </header>
        <section aria-labelledby="featured" className="space-y-4">
          <h2 id="featured" className="sr-only">Selected work</h2>
          <SignalExhibits />
        </section>
      </div>
      {projects.length > 0 && (
        <section aria-labelledby="concepts" className={`${styles.section} ${styles.concepts} space-y-4`}>
          <h2 id="concepts">Architecture concepts</h2>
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
