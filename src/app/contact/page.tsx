import type { Metadata } from "next";
import { getSiteData } from "@/lib/content";
import { PhysicsLanyard } from "@/components/contact/PhysicsLanyard";
import styles from "@/components/signal/signal.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Samarth Patil or find him on LinkedIn and GitHub.",
};

export default async function ContactPage() {
  const { profile } = await getSiteData();
  const channels = [
    { title: "GitHub", href: profile.github, note: "Source code and ongoing work" },
    { title: "LinkedIn", href: profile.linkedin, note: "Professional profile" },
    { title: "X", href: profile.x, note: "Short updates and links" },
  ];

  return (
    <main className={styles.archive}>
      <header className={styles.contact}>
        <p className={styles.label}>Signal Archive / Correspondence</p>
        <h1 className={styles.caseTitle}>Say hello.</h1>
        <p>For internships, student projects, or a quick hello, email is easiest.</p>
        <div className={styles.actions}>
          <a href={`mailto:${profile.email}`} className={styles.ticket}>{profile.email} <span aria-hidden="true">↗︎</span></a>
        </div>
      </header>
      <section className={styles.section} aria-labelledby="channels">
        <h2 id="channels">Elsewhere.</h2>
        <ul className={styles.channels}>
          {channels.map((channel) => channel.href && (
            <li key={channel.title}>
              <a className={styles.textLink} href={channel.href}>{channel.title} <span aria-hidden="true">↗︎</span></a>
              <span>{channel.note}</span>
            </li>
          ))}
        </ul>
        <details className={styles.contactObject}>
          <summary>View the original interactive contact card</summary>
          <div className="max-w-sm p-4"><PhysicsLanyard /></div>
        </details>
      </section>
    </main>
  );
}
