import Link from "next/link";
import { sourceLocale, type ActiveLocale } from "../localization/locales";
import missingWork from "../missing-work.json";
import styles from "./Projects.module.css";

export default function MissingWorkResearch({
  locale,
  indexHref
}: {
  locale: ActiveLocale;
  indexHref: string;
}) {
  const entry = missingWork[sourceLocale(locale)];
  const { research } = entry;

  return (
    <section
      className={`${styles.evidencePanel} ${styles.researchSection}`}
      aria-labelledby="research-heading"
    >
      <span>{research.kicker}</span>
      <h2 id="research-heading">{research.title}</h2>
      <ul>
        {research.questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <p className={styles.researchNote}>{research.method}</p>
      <p className={styles.researchNote}>{research.status}</p>
      <p className={styles.researchNote}>{research.triad}</p>
      <div className={styles.linkRow}>
        <Link className="button ghost" href={`${indexHref}/haam-jobs`}>
          {research.links.haamJobs}
        </Link>
        <Link className="button ghost" href={`${indexHref}/humanitys-backlog`}>
          {research.links.humanitysBacklog}
        </Link>
        <Link
          className="button ghost"
          href="/research/agent-code"
          hrefLang={locale === "en" ? undefined : "en"}
        >
          {research.links.agentCode}
        </Link>
      </div>
    </section>
  );
}
