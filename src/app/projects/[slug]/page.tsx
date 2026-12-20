import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { exhibitArt } from "@/components/signal/SignalExhibits";
import styles from "@/components/signal/signal.module.css";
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

  const art = exhibitArt[project.slug];
  return (
    <main className={`${styles.archive} ${styles.caseStudy}`}>
      <div><Link href="/projects" className={styles.textLink}>← Project index</Link></div>
      <header className={styles.caseHeader}>
        <div>
          <p className={styles.label}>{project.context}</p>
          <h1 className={styles.caseTitle}>{project.title}</h1>
          <p className={styles.caseSummary}>{project.summary}</p>
          <ul aria-label="Technologies" className={`${styles.tags} ${styles.label}`}>
            {project.stack.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <a className={styles.ticket} href={project.repository}>Source and setup <span aria-hidden="true">↗︎</span></a>
        </div>
        {art && <figure className={styles.plate}>
          <Image src={`/signal/${art.asset}.svg`} alt="" width={760} height={440} unoptimized />
          <figcaption className={styles.label}>{art.caption} / Illustration</figcaption>
        </figure>}
      </header>
      <div className={styles.caseSections}>
        {[
          ["What the team built", project.workflow],
          ["Design decision", project.tradeoff],
          ["Limitations and credits", project.limitations],
        ].map(([title, content]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{content}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
