import updates from "../research-updates.json";
import { htmlLanguages, localePath, localesForPath, type ActiveLocale } from "../localization/locales";
import styles from "./ResearchUpdates.module.css";

const labels: Record<ActiveLocale, readonly [string, string]> = {
  en: ["Research updates", "All updates"], et: ["Uurimistöö uudised", "Kõik uudised"], "zh-TW": ["研究動態", "所有動態"],
  bg: ["Новини от изследванията", "Всички новини"], hr: ["Novosti iz istraživanja", "Sve novosti"],
  cs: ["Novinky z výzkumu", "Všechny novinky"], da: ["Forskningsnyt", "Alle opdateringer"],
  nl: ["Onderzoeksnieuws", "Alle updates"], fi: ["Tutkimusuutiset", "Kaikki päivitykset"],
  fr: ["Actualités de la recherche", "Toutes les actualités"], de: ["Forschungsaktualisierungen", "Alle Aktualisierungen"],
  el: ["Νέα της έρευνας", "Όλες οι ενημερώσεις"], hu: ["Kutatási hírek", "Minden frissítés"],
  ga: ["Nuacht taighde", "Gach nuashonrú"], it: ["Aggiornamenti della ricerca", "Tutti gli aggiornamenti"],
  lv: ["Pētniecības jaunumi", "Visi jaunumi"], lt: ["Tyrimų naujienos", "Visos naujienos"],
  mt: ["Aġġornamenti tar-riċerka", "L-aġġornamenti kollha"], pl: ["Aktualności badawcze", "Wszystkie aktualności"],
  pt: ["Novidades da investigação", "Todas as atualizações"], ro: ["Noutăți din cercetare", "Toate actualizările"],
  sk: ["Novinky z výskumu", "Všetky novinky"], sl: ["Novice o raziskavah", "Vse novosti"],
  es: ["Novedades de investigación", "Todas las novedades"], sv: ["Forskningsnyheter", "Alla uppdateringar"],
  ja: ["研究の最新情報", "すべての更新"], ko: ["연구 소식", "모든 업데이트"],
  uk: ["Новини досліджень", "Усі оновлення"], ru: ["Новости исследований", "Все обновления"],
  nb: ["Forskningsnytt", "Alle oppdateringer"], tr: ["Araştırma güncellemeleri", "Tüm güncellemeler"],
  "zh-CN": ["研究动态", "所有动态"], id: ["Kabar penelitian", "Semua pembaruan"],
  vi: ["Tin mới về nghiên cứu", "Tất cả cập nhật"], ar: ["مستجدات الأبحاث", "جميع المستجدات"],
  hi: ["शोध की नई जानकारी", "सभी अपडेट"], "pt-BR": ["Novidades da pesquisa", "Todas as atualizações"],
  "es-419": ["Novedades de investigación", "Todas las novedades"],
};

type LocalizedEntryCopy = { project: string; title: string };

export default function ResearchUpdates({ locale, archive = false }: {locale: ActiveLocale; archive?: boolean}) {
  const [heading, all] = labels[locale];
  const sorted = [...updates].sort((a,b) => b.date.localeCompare(a.date));
  const visible = archive ? sorted : sorted.slice(0,5);
  const dateFormat = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return (
    <section id="research-updates" className={`shell ${styles.feed}`} aria-labelledby="research-updates-heading">
      <div className={styles.header}>
        <h2 id="research-updates-heading" className="section-kicker"><span className="pulse" aria-hidden="true" /> {heading}</h2>
        {!archive && <a className={styles.archiveLink} href={localePath(locale,"/research") + "#research-updates"}>{all} <span aria-hidden="true">↗</span></a>}
      </div>
      <ol className={styles.list}>
        {visible.map(entry => {
          const record = entry as Record<string, unknown>;
          const candidate = locale !== "en" ? record[locale] as LocalizedEntryCopy | undefined : undefined;
          const translation = candidate && typeof candidate.project === "string" && typeof candidate.title === "string" ? candidate : undefined;
          const language = translation ? htmlLanguages[locale] : "en";
          const [path, fragment] = entry.href.split("#");
          const localTarget = Boolean(entry.localizedRoutes && localesForPath(path).includes(locale));
          const href = localTarget ? localePath(locale,path) + (fragment ? "#" + fragment : "") : entry.href;
          const targetHrefLang = localTarget ? htmlLanguages[locale] : "en";
          return (
            <li className={styles.row} key={entry.id}>
              <time dateTime={entry.date} className={styles.date}>{dateFormat.format(new Date(entry.date + "T00:00:00Z"))}</time>
              <a
                className={styles.entry}
                href={href}
                hrefLang={targetHrefLang}
                lang={language}
                dir={language === "ar" ? "rtl" : "auto"}
                data-research-fallback={language === "en" && locale !== "en" ? "en" : undefined}
              >
                <span className={styles.project}>{translation?.project ?? entry.project}</span>
                <span className={styles.title}>{translation?.title ?? entry.title}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
