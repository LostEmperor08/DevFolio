import Link from "next/link";
import { getSiteData } from "@/lib/content";
import type { Metadata } from "next";
import styles from "@/components/signal/signal.module.css";

export const metadata: Metadata = {
  title: "Field Notes",
  description: "Samarth Patil’s notes on software, systems, and what he learns while building.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const { posts } = await getSiteData();

  return (
    <main className={`${styles.archive} ${styles.section}`}>
      <header className={styles.indexHeader}>
        <p className={styles.label}>Signal Archive / Writing</p>
        <h1 className={styles.caseTitle}>Field notes.</h1>
        <p className={styles.caseSummary}>Notes on software, systems, and what I learn while building.</p>
      </header>
      {posts.length === 0 ? <p>No articles published yet.</p> : (
        <ol className={styles.ledger}>
          {posts.map((post, index) => {
            const words = post.content.join(" ").split(/\s+/).length;
            const readTime = Math.max(1, Math.ceil(words / 180));
            return (
              <li key={post.slug} className={styles.ledgerRow}>
                <span className={styles.label} aria-hidden="true">{String(index + 1).padStart(2, "0")} /</span>
                <div>
                  <p className={styles.label}>{post.category || "Essay"} / <time dateTime={post.date}>{post.date}</time> / {readTime} min</p>
                  <h2><Link href={`/blog/${post.slug}`} className={styles.textLink}>{post.title} <span aria-hidden="true">↗︎</span></Link></h2>
                  <p>{post.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </main>
  );
}
