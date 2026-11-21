import { chickenCampaignCopy } from "../chicken-campaign-copy";
import { getCatalog } from "../localization/catalogs";
import { localizedTree, translatedObject } from "../localization/render";
import { sourceLocale, type ActiveLocale } from "../localization/locales";
import coverage from "../../research/chickens-no-cages/public-responses-2026-11-21.json";
import styles from "./ChickenOutreachTracker.module.css";

export default function ChickenPublicCoverage({ locale }: { locale: ActiveLocale }) {
  const catalog = getCatalog(locale, "civic");
  const t = translatedObject(chickenCampaignCopy[sourceLocale(locale)], catalog);
  const labels = {
    official: t.coverageOfficialLabel,
    media: t.coverageMediaLabel,
    ngo: t.coverageNgoLabel,
    producer: t.coverageProducerLabel
  };
  const sources = new Map(coverage.sources.map(source => [source.id, source]));

  return localizedTree((
    <section className={styles.publicCoverage} id="public-coverage" aria-labelledby="public-coverage-heading">
      <div className={styles.coverageHeading}>
        <p className={styles.kicker}>{t.coverageChecked}: <time dateTime={coverage.checkedAt}>{coverage.checkedAt}</time></p>
        <h3 id="public-coverage-heading">{t.coverageTitle}</h3>
        <p>{t.coverageIntro}</p>
      </div>
      <div className={styles.coverageGrid}>
        {coverage.items.map(item => {
          const source = sources.get(item.sourceId)!;
          const title = t[item.titleKey as keyof typeof t];
          const update = item.updateKey ? t[item.updateKey as keyof typeof t] : null;
          return <article className={`${styles.researchRecord} ${styles.coverageCard}`} key={item.id} aria-labelledby={`coverage-${item.id}`}>
            <p className={styles.coverageMeta}>
              <span>{labels[item.kind as keyof typeof labels]}</span>
              {item.date ? <time dateTime={item.date}>{item.date}</time> : <span>{t.coverageUndated}</span>}
              {item.background && <span className={styles.coverageBackground}>{t.coverageBackground}</span>}
            </p>
            <h4 id={`coverage-${item.id}`}>{title}</h4>
            <p>{t[item.bodyKey as keyof typeof t]}</p>
            {update && <p>{update}</p>}
            <div className={styles.researchLinks}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.coverageReadSource}: ${item.publisher}: ${title}`}>{t.coverageReadSource} · {item.publisher}</a>
              {item.additionalSources?.includes("bill970") && <a href={sources.get("bill970")!.url} target="_blank" rel="noopener noreferrer">970 SE ↗</a>}
            </div>
          </article>;
        })}
      </div>
      <p className={styles.coverageLimit}>{t.coverageLimit}</p>
    </section>
  ), locale, catalog);
}
