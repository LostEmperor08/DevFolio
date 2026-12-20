import Image from "next/image";
import Link from "next/link";
import { AlgorithmSandbox } from "@/components/home/AlgorithmSandbox";
import { SignalExhibits } from "@/components/signal/SignalExhibits";
import styles from "@/components/signal/signal.module.css";
import { getSiteData } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, posts } = await getSiteData();
  const latestPost = posts[0];

  return (
    <main className={styles.archive} id="main-content">
      <section className={styles.cover} aria-labelledby="intro">
        <div className={styles.coverText}>
          <p className={styles.label}><span className={styles.dot} aria-hidden="true" /> Samarth Patil / Bengaluru</p>
          <h1 id="intro" className={styles.display}>Signal<br /><em>Archive.</em></h1>
          <p className={styles.lead}>I’m Samarth, a first-year ISE student at REVA exploring backend development and cybersecurity. My projects ask what we can learn from the traces a system leaves behind.</p>
          <div className={styles.actions}>
            <a href="#exhibits" className={styles.ticket}>Explore the work <span aria-hidden="true">↓</span></a>
            <a href={profile.github} className={styles.textLink}>GitHub <span aria-hidden="true">↗︎</span></a>
          </div>
        </div>
        <figure className={styles.coverArt}>
          <Image src="/signal/field.svg" alt="" width={720} height={650} unoptimized fetchPriority="high" />
          <figcaption className={styles.label}><span>Fig. 00 / Contour study</span><span>Vol. 01</span></figcaption>
        </figure>
      </section>

      <section aria-labelledby="exhibits" className={styles.section}>
        <div className={styles.sectionHead}>
          <div><p className={styles.label}>01 / Project gallery</p><h2 id="exhibits">The exhibits.</h2></div>
          <Link href="/projects" className={styles.textLink}>Project index <span aria-hidden="true">↗︎</span></Link>
        </div>
        <SignalExhibits />
      </section>

      <section aria-labelledby="lab" className={styles.lab}>
        <div>
          <p className={styles.label}>02 / Interactive study</p>
          <h2 id="lab">A path through<br /> the noise.</h2>
          <p>Run the shortest-path playground and watch which cells it checks before it reaches the goal. All steps cost the same here, so breadth-first search finds the same shortest path as Dijkstra.</p>
        </div>
        <AlgorithmSandbox />
      </section>

      {latestPost && (
        <section className={styles.dispatch} aria-labelledby="dispatch">
          <div><p className={styles.label}>03 / Writing</p><h2 id="dispatch">Field notes.</h2></div>
          <article>
            <p className={styles.label}>{latestPost.category} / {latestPost.date}</p>
            <h3><Link className={styles.textLink} href={`/blog/${latestPost.slug}`}>{latestPost.title} <span aria-hidden="true">↗︎</span></Link></h3>
            <p>{latestPost.description}</p>
            <Link href="/blog" className={styles.textLink}>All writing <span aria-hidden="true">↗︎</span></Link>
          </article>
        </section>
      )}

      <section className={styles.contact} aria-labelledby="say-hello">
        <p className={styles.label}>04 / Correspondence</p>
        <h2 id="say-hello">Say hello.</h2>
        <p>Up for an internship conversation or a student project? Drop me a note.</p>
        <div className={styles.actions}>
          <a href={`mailto:${profile.email}`} className={styles.ticket}>{profile.email} <span aria-hidden="true">↗︎</span></a>
          {profile.linkedin && <a href={profile.linkedin} className={styles.textLink}>LinkedIn <span aria-hidden="true">↗︎</span></a>}
        </div>
      </section>
    </main>
  );
}
