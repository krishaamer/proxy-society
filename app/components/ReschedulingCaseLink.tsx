import Link from "next/link";
import styles from "./ReschedulingCaseLink.module.css";

/** English-only field note, separate from the shared translation inventory. */
export default function ReschedulingCaseLink() {
  return (
    <aside className={styles.note} aria-labelledby="rescheduling-note-title">
      <div className={styles.meta}>
        <span>Observed field note</span>
        <time dateTime="2026-11-25">25 November 2026</time>
      </div>
      <div className={styles.body}>
        <div>
          <h2 id="rescheduling-note-title">Delegating a reschedule</h2>
          <p>A small appointment change makes authority, human correction, verification and social representation visible. One observed interaction, with its limits intact.</p>
        </div>
        <Link className={styles.link} href="/research/delegating-a-reschedule" hrefLang="en">
          Read the field note <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </aside>
  );
}
