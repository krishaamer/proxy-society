import {getCatalog} from "../localization/catalogs";
import {localizedTree,translatedObject} from "../localization/render";
import {sourceLocale, type ActiveLocale} from "../localization/locales";
import {
  chickenLegislationChecked, chickenLegislativeDevelopments,
  chickenLegislativeSources, chickenLatestCopy, chickenProcessParticipants
} from "../chicken-legislation";
import styles from "./ChickenOutreachTracker.module.css";

export default function ChickenLegislativeUpdate({ locale }: { locale: ActiveLocale }) {
  const t = translatedObject(chickenLatestCopy[sourceLocale(locale)],getCatalog(locale,"civic"));
  return localizedTree((
    <section className={styles.issuePanel} aria-labelledby="latest-legislation-heading" id="latest-legislation">
      <div className={styles.subhead}>
        <p className={styles.kicker}>{t.checked}: <time dateTime={chickenLegislationChecked}>{chickenLegislationChecked}</time></p>
        <h2 id="latest-legislation-heading" style={{ fontSize: "clamp(28px, 3vw, 43px)", fontWeight: 660, letterSpacing: "-.04em", lineHeight: 1.02, margin: "0 0 10px" }}>{t.heading}</h2>
        <p>{t.dates} <a href={chickenLegislativeSources.proposal} target="_blank" rel="noopener noreferrer">{t.source}</a></p>
      </div>
      {chickenLegislativeDevelopments.map((event) => (
        <article className={styles.researchRecord} key={event.id}>
          <p className={styles.researchSubject}>
            {t.eventDate}: <time dateTime={event.eventDate}>{event.eventDate}</time>
            {event.publishedAt && <> · {t.publication}: <time dateTime={event.publishedAt}>{event.publishedAt}</time></>}
          </p>
          <p className={styles.researchTopic}>{event.description[sourceLocale(locale)]}</p>
          <div className={styles.researchLinks}>
            <a href={event.source} target="_blank" rel="noopener noreferrer" aria-label={t.source + ": " + event.eventDate + ": " + event.id}>{t.source}</a>
            {event.copy && <a href={event.copy} target="_blank" rel="noopener noreferrer">{t.copy}</a>}
          </div>
        </article>
      ))}
    </section>
  ), locale, getCatalog(locale,"civic"));
}

export function ChickenMemberLegislativeUpdate({ name, locale }: { name: string; locale: ActiveLocale }) {
  const participation = chickenProcessParticipants[name];
  if (!participation) return null;
  const t = translatedObject(chickenLatestCopy[sourceLocale(locale)],getCatalog(locale,"civic"));
  return localizedTree((
    <section className={styles.researchRecord} aria-label={t.memberHeading + ": " + name}>
      <h4>{t.memberHeading}</h4>
      <p className={styles.researchTopic}>{participation === "for" ? t.motionFor : participation === "against" ? t.motionAgainst : t.absent}</p>
      <p className={styles.researchWarning}>{t.caveat}</p>
      <div className={styles.researchLinks}>
        <a href={chickenLegislativeSources.minutes} target="_blank" rel="noopener noreferrer" aria-label={t.source + ": " + name + ": 19.10.2026"}>{t.source}</a>
        <a href={chickenLegislativeSources.minutesCopy} target="_blank" rel="noopener noreferrer">{t.copy}</a>
      </div>
      {name === "Urmas Kruuse" && <>
        <p className={styles.researchTopic}>{t.kruuse}</p>
        <a href={chickenLegislativeSources.welfare899} target="_blank" rel="noopener noreferrer" aria-label={t.source + ": Urmas Kruuse: 899 SE: 21.10.2026"}>{t.source}</a>
      </>}
    </section>
  ), locale, getCatalog(locale,"civic"));
}
