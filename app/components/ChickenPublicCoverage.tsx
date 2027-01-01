import { chickenCampaignCopy } from "../chicken-campaign-copy";
import { getCatalog } from "../localization/catalogs";
import { localizedTree, translatedObject } from "../localization/render";
import { sourceLocale, type ActiveLocale } from "../localization/locales";
import coverage from "../../research/chickens-no-cages/public-responses-2026-11-21.json";
import ministryReply from "../../research/chickens-no-cages/ministry-reply-2026-12-02.json";
import fundingUpdate from "../../writing/chickens-no-cages/2026-12-18-funding-localization.json";
import ptaInspections from "../../public/data/pta-inspections-2025-2026.json";
import styles from "./ChickenOutreachTracker.module.css";

export default function ChickenPublicCoverage({ locale }: { locale: ActiveLocale }) {
  const catalog = getCatalog(locale, "civic");
  const t = translatedObject(chickenCampaignCopy[sourceLocale(locale)], catalog);
  const funding = locale === "en" || locale === "et" || locale === "zh-TW" ? fundingUpdate.copy[locale] : null;
  const labels = {
    official: t.coverageOfficialLabel,
    media: t.coverageMediaLabel,
    ngo: t.coverageNgoLabel,
    producer: t.coverageProducerLabel
  };
  const linkedSourceLabels = new Map([
    ["bill970", "970 SE"],
    ["commissionAnimalWelfare", t.coverageCommissionLabel]
  ]);
  const items = [ptaInspections.item, ministryReply.item, ...coverage.items];
  const sources = new Map([...coverage.sources, ...ministryReply.sources, ptaInspections.source].map(source => [source.id, source]));

  return localizedTree((
    <section className={styles.publicCoverage} id="public-coverage" aria-labelledby="public-coverage-heading">
      <div className={styles.coverageHeading}>
        <p className={styles.kicker}>{t.coverageChecked}: <time dateTime={funding ? fundingUpdate.date : ptaInspections.checkedAt}>{funding ? fundingUpdate.date : ptaInspections.checkedAt}</time></p>
        <h3 id="public-coverage-heading">{t.coverageTitle}</h3>
        <p>{t.coverageIntro}</p>
      </div>
      <div className={styles.coverageGrid}>
        {funding && (
          <article className={`${styles.researchRecord} ${styles.coverageCard}`} aria-labelledby="cage-free-funding-update">
            <p className={styles.coverageMeta}>
              <span>{labels.official}</span>
              <time dateTime={fundingUpdate.date}>{fundingUpdate.date}</time>
            </p>
            <h4 id="cage-free-funding-update">{funding.title}</h4>
            <p>{funding.current}</p>
            <p>{funding.next}</p>
          </article>
        )}
        {items.map(item => {
          const source = sources.get(item.sourceId)!;
          const title = t[item.titleKey as keyof typeof t];
          const update = "updateKey" in item ? t[item.updateKey as keyof typeof t] : null;
          return <article className={`${styles.researchRecord} ${styles.coverageCard}`} key={item.id} aria-labelledby={`coverage-${item.id}`}>
            <p className={styles.coverageMeta}>
              <span>{labels[item.kind as keyof typeof labels]}</span>
              {item.date ? <time dateTime={item.date}>{item.date}</time> : <span>{t.coverageUndated}</span>}
              {item.background && <span className={styles.coverageBackground}>{t.coverageBackground}</span>}
            </p>
            <h4 id={`coverage-${item.id}`}>{title}</h4>
            <p>{t[item.bodyKey as keyof typeof t]}</p>
            {update && <p>{update}</p>}
            {item.id === ptaInspections.item.id && <>
              <table className={styles.inspectionTable} aria-labelledby={`coverage-${item.id}`}>
                <thead>
                  <tr>
                    <th scope="col">{t.coveragePtaMeasure}</th>
                    {ptaInspections.periods.map(period => (
                      <th scope="col" key={period.year}>
                        {period.year}
                        {period.yearToDate && <span>{t.coveragePtaYtd}</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ptaInspections.rows.map(row => (
                    <tr key={row.labelKey}>
                      <th scope="row">{t[row.labelKey as keyof typeof t]}</th>
                      {row.values.map((value, index) => (
                        <td key={ptaInspections.periods[index].year}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{t.coveragePtaNote}</p>
            </>}
            <div className={styles.researchLinks}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.coverageReadSource}: ${item.publisher}: ${title}`}>{t.coverageReadSource} · {item.publisher}</a>
              {item.additionalSources?.filter(id => linkedSourceLabels.has(id)).map(id => (
                <a key={id} href={sources.get(id)!.url} target="_blank" rel="noopener noreferrer">{linkedSourceLabels.get(id)} ↗</a>
              ))}
            </div>
          </article>;
        })}
      </div>
      <p className={styles.coverageLimit}>{t.coverageLimit} <time dateTime={coverage.checkedAt}>({coverage.checkedAt})</time></p>
    </section>
  ), locale, catalog);
}
