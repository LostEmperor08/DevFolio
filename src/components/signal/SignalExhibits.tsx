import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/lib/featured-projects";
import styles from "./signal.module.css";

export const exhibitArt: Record<string, { asset: string; caption: string }> = {
  "deepfake-x": { asset: "evidence", caption: "Waveform study" },
  "chakravyuh-setu": { asset: "network", caption: "Network study" },
};

export function SignalExhibits() {
  return (
    <div className={styles.exhibits}>
      {featuredProjects.map((project, index) => {
        const art = exhibitArt[project.slug];
        return (
          <article className={styles.exhibit} key={project.slug}>
            <Link href={`/projects/${project.slug}`} className={styles.exhibitLink} aria-label={`Read the ${project.title} case study`}>
              {art && (
                <figure className={styles.plate}>
                  <Image src={`/signal/${art.asset}.svg`} alt="" width={760} height={440} unoptimized />
                  <figcaption className={styles.label}>0{index + 1} / {art.caption}</figcaption>
                </figure>
              )}
              <h3>{project.title}<span aria-hidden="true">↗︎</span></h3>
            </Link>
            <p className={styles.label}>{project.context}</p>
            <p>{project.summary}</p>
            <a href={project.repository} className={styles.textLink} aria-label={`${project.title} source code`}>Source code <span aria-hidden="true">↗︎</span></a>
          </article>
        );
      })}
    </div>
  );
}
