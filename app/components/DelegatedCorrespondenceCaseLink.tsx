import Link from "next/link";
import styles from "./ReschedulingCaseLink.module.css";

/** English-only field note, separate from the translation inventory. */
export default function DelegatedCorrespondenceCaseLink() {
  return (
    <aside className={styles.note} aria-labelledby="delegated-correspondence-note-title">
      <div className={styles.meta}>
        <span>Observed field note</span>
        <time dateTime="2026-12-07">7 December 2026</time>
      </div>
      <div className={styles.body}>
        <div>
          <h2 id="delegated-correspondence-note-title">{"A Conversation I Didn't Know I Was Having"}</h2>
          <p>Human knowledge, machine expression, delayed awareness and the moment to show up. One anonymized academic exchange.</p>
        </div>
        <Link className={styles.link} href="/research/a-conversation-i-didnt-know-i-was-having" hrefLang="en">Read the field note <span aria-hidden="true">↗</span></Link>
      </div>
    </aside>
  );
}
