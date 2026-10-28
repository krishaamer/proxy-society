import Link from "next/link";
import styles from "./Projects.module.css";
import ChickenOutreachTracker from "./ChickenOutreachTracker";
import ChickenLegislativeUpdate from "./ChickenLegislativeUpdate";
import { chickenLegislativeSources } from "../chicken-legislation";
import { getProject, getProjects } from "../projects-data";
import { civicLanguageRoutes, estonianChickensProject, type CivicLocale } from "../chicken-locales";

const labels = {
  en: {
    home: "/", index: "/projects", otherPrefix: "/zh-tw/projects", otherLabel: "繁中", contact: "/contact",
    back: "All projects", intent: "Human intent", action: "System / agent action", boundary: "Hard boundary",
    evidence: "Evidence in the system", question: "Proxy Society question", status: "Current status",
    previous: "Previous", next: "Next", contactLabel: "Contact"
  },
  "zh-TW": {
    home: "/zh-tw", index: "/zh-tw/projects", otherPrefix: "/projects", otherLabel: "EN", contact: "/zh-tw/contact",
    back: "全部專案", intent: "人類意圖", action: "系統 / 代理人行動", boundary: "硬邊界",
    evidence: "系統中的證據", question: "Proxy Society 問題", status: "目前狀態",
    previous: "上一個", next: "下一個", contactLabel: "聯絡"
  },
  et: {
    home: "/", index: "/projects", otherPrefix: "/projects", otherLabel: "EN", contact: "/contact",
    back: "Kõik projektid (EN)", intent: "Inimese soov", action: "Süsteemi / agendi tegevus", boundary: "Põhimõtteline piir",
    evidence: "Kontrollitavad tõendid", question: "Proxy Society uurimisküsimus", status: "Praegune seis",
    previous: "Eelmine", next: "Järgmine", contactLabel: "Kontakt"
  }
} as const;

const civicUpdate = {
  en: {
    status: "Legislation checked 28 October 2026 / quotation research dated 23 October",
    latest: "Latest legislative update ↓",
    historical: "The parliamentary quotations and research below retain their original audit dates. For the latest bill status, use the separately dated 28 October panel above. Earlier agenda listings do not establish completed readings or decisions.",
    evidence: [
      "828 SE remains at the second-reading stage, with first reading completed. This does not establish that the second reading has occurred.",
      "970 SE is marked sent to first reading. A plenary date and the detailed outcome of the 26 October committee item have not been independently verified.",
      "The 19 October votes concerned adding 828 SE to a weekly work programme, not the substantive cage ban. The minutes were registered on 26 October.",
      "An unsent draft is not contact; a missing reply is not opposition. The 101-member quotation research retains its own source dates."
    ]
  },
  et: {
    status: "Menetlus kontrollitud 28.10.2026 / tsitaatide uurimisväljavõte 23.10.2026",
    latest: "Viimased menetlusandmed ↓",
    historical: "Allpool olevate tsitaatide ja uurimiskirjete algsed kontrollikuupäevad jäävad alles. Eelnõude värskeim seis on ülal eraldi 28. oktoobri paneelis. Varasem päevakorrakirje ei kinnita lugemise toimumist ega otsust.",
    evidence: [
      "828 SE on teise lugemise etapis ning esimene lugemine on lõpetatud. Sellest ei järeldu, et teine lugemine oleks toimunud.",
      "970 SE on saadetud esimesele lugemisele. Täiskogu kuupäeva ja 26. oktoobri komisjoni päevakorrapunkti täpset tulemust ei ole kinnitatud.",
      "19. oktoobri hääled puudutasid 828 SE lisamist nädala töökavasse, mitte puurispidamise keelustamist. Protokoll registreeriti 26. oktoobril.",
      "Saatmata mustand ei ole pöördumine ning vastamata kiri ei tähenda vastuseisu. 101 saadiku tsitaatide uurimisandmetel säilivad nende allikakuupäevad."
    ]
  },
  "zh-TW": {
    status: "立法資料查核：2026 年 10 月 28 日／引言研究快照：10 月 23 日",
    latest: "最新立法進展 ↓",
    historical: "下方國會引言及研究紀錄保留原始查核日期。最新法案狀態請以上方獨立標示的 10 月 28 日更新為準。先前列入議程不代表已完成審議或作成決議。",
    evidence: [
      "828 SE 仍在二讀階段，一讀已完成；這不代表二讀已舉行。",
      "970 SE 已列為送交一讀。尚未核實院會日期或 10 月 26 日委員會議程項目的具體結果。",
      "10 月 19 日的表決只涉及是否把 828 SE 納入當週工作議程，不是對禁籠政策的表決。會議紀錄於 10 月 26 日登錄。",
      "未寄出的草稿不算聯繫，未回覆也不等於反對。101 位議員的引言研究保留各自來源日期。"
    ]
  }
} as const;

export default function ProjectCasePage({ locale, slug }: { locale: CivicLocale; slug: string }) {
  const t = labels[locale];
  const fallbackLocale = locale === "et" ? "en" : locale;
  const projects = getProjects(fallbackLocale);
  const originalProject = locale === "et" && slug === "chickens-no-cages"
    ? estonianChickensProject : getProject(slug, fallbackLocale);
  if (!originalProject) return null;
  const civic = slug === "chickens-no-cages";
  const update = civicUpdate[locale];
  const project = civic ? {
    ...originalProject,
    status: update.status,
    evidence: [...update.evidence],
    links: [
      { label: "Riigikogu 828 SE ↗", href: chickenLegislativeSources.bill828 },
      { label: "Riigikogu 970 SE ↗", href: chickenLegislativeSources.bill970 }
    ]
  } : originalProject;
  const index = projects.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];

  return (
    <main className={styles.page} lang={locale === "zh-TW" ? "zh-Hant-TW" : locale}>
      <div className="ambient-grid" aria-hidden="true" />
      <header className="site-header shell">
        <a className="wordmark" href={t.home}>
          <span className="mark" aria-hidden="true">P/S</span>
          <span className="wordmark-copy"><strong>PROXY SOCIETY</strong><small>HUMAN / AGENT / SOCIETY</small></span>
        </a>
        <nav aria-label={locale === "et" ? "Põhinavigatsioon" : "Primary navigation"}>
          <a href={t.index}>{t.back}</a>
          {civic ? <>
            {([
              { code: "et", label: "ET", lang: "et" },
              { code: "en", label: "EN", lang: "en" },
              { code: "zh-TW", label: "繁中", lang: "zh-Hant-TW" }
            ] as const).filter((option) => option.code !== locale).map((option) => (
              <a key={option.code} className="locale-switch" href={civicLanguageRoutes[option.code]} hrefLang={option.lang} lang={option.lang}
                aria-label={`${option.label} · ${locale === "et" ? `Loe projekti ${option.code === "en" ? "inglise" : "hiina"} keeles` : `Read this case in ${option.code === "et" ? "Estonian" : option.code === "en" ? "English" : "Traditional Chinese"}`}`}>
                {option.label}
              </a>
            ))}
          </> : <a className="locale-switch" href={`${t.otherPrefix}/${project.slug}`}>{t.otherLabel}</a>}
          <a className="nav-cta" href={t.contact}>{t.contactLabel}</a>
        </nav>
      </header>
      <section className={`${styles.caseHero} shell`}>
        <div className={styles.caseMeta}>
          <a href={t.index}>← {t.back}</a>
          <span className={styles.mono}>{project.number} / {project.domain} / {project.year}</span>
        </div>
        <div className={styles.caseHeroGrid}>
          <h1><span>{project.name}</span><em>{project.tagline}</em></h1>
          <div className={styles.caseLead}>
            <strong>{project.status}</strong><p>{project.summary}</p>
            {civic && <div className={styles.linkRow}>
              <a className="button primary" href="#latest-legislation">{update.latest}</a>
              <a className="button ghost" href="#outreach">{locale === "zh-TW" ? "查看公開追蹤紀錄 ↓" : locale === "et" ? "Vaata avalikku registrit ↓" : "Explore the public tracker ↓"}</a>
            </div>}
          </div>
        </div>
      </section>
      <section className={`${styles.caseBody} shell`}>
        {civic && <>
          <ChickenLegislativeUpdate locale={locale} />
          <div className={styles.boundary}><span>28.10.2026 / 23.10.2026</span><p>{update.historical}</p></div>
          <ChickenOutreachTracker locale={locale} />
        </>}
        <div className={styles.signalGrid}>
          <article className={styles.signal}><span>01 / {t.intent}</span><h2>{t.intent}</h2><p>{project.humanIntent}</p></article>
          <article className={styles.signal}><span>02 / {t.action}</span><h2>{t.action}</h2><p>{project.systemAction}</p></article>
          <article className={styles.signal}><span>03 / {t.boundary}</span><h2>{t.boundary}</h2><p>{project.boundary}</p></article>
        </div>
        <div className={styles.boundary}><span>INTENT PRESERVATION / CORE</span><p>{project.boundary}</p></div>
        <div className={styles.lowerGrid}>
          <section className={styles.evidencePanel}>
            <span>{t.evidence}</span><h2>{t.evidence}</h2>
            <ul>{project.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.links.length > 0 && <div className={styles.linkRow}>
              {project.links.map((link) => <a className="button ghost" href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
            </div>}
          </section>
          <aside className={styles.questionPanel}>
            <span>{t.question}</span><h2>{t.question}</h2><p>{project.question}</p>
            <div className={styles.statusBox}><small>{t.status}</small><strong>{project.status}</strong></div>
          </aside>
        </div>
        <nav className={styles.caseNav} aria-label={locale === "et" ? "Projektide vahel liikumine" : "Project cases"}>
          {locale === "et" ? <Link href="/projects">← Teised projektid inglise keeles</Link> : <>
            <a href={`${t.index}/${previous.slug}`}>← {t.previous}: {previous.name}</a>
            <a href={`${t.index}/${next.slug}`}>{t.next}: {next.name} →</a>
          </>}
        </nav>
      </section>
      <footer className="site-footer shell">
        <span>© 2026 PROXY SOCIETY MTÜ</span><span>{locale === "et" ? "JUHTUM" : "FIELD SYSTEM"} {project.number} / 11</span>
        <a href="mailto:hello@proxysociety.org">hello@proxysociety.org</a>
      </footer>
    </main>
  );
}
