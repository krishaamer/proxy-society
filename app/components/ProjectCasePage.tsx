import { chickenCampaignCopy } from "../chicken-campaign-copy";
import { localizedTree } from "../localization/render";
import {getCatalog} from "../localization/catalogs";
import {contentLocale, sourceLocale, type ActiveLocale} from "../localization/locales";
import SiteHeader from "./SiteHeader";
import Link from "next/link";
import styles from "./Projects.module.css";
import ChickenOutreachTracker from "./ChickenOutreachTracker";
import ChickenLegislativeUpdate from "./ChickenLegislativeUpdate";
import { chickenLegislativeSources } from "../chicken-legislation";
import { getProject, getProjects } from "../projects-data";
import {civicLanguageRoutes, estonianChickensProject} from "../chicken-locales";
import missingWork from "../missing-work.json";
import LabourResearchLink from "./LabourResearchLink";
import ReschedulingCaseLink from "./ReschedulingCaseLink";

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
    home: "/et", index: "/et/projects", otherPrefix: "/projects", otherLabel: "EN", contact: "/et/contact",
    back: "Kõik projektid", intent: "Inimese soov", action: "Süsteemi / agendi tegevus", boundary: "Põhimõtteline piir",
    evidence: "Kontrollitavad tõendid", question: "Proxy Society uurimisküsimus", status: "Praegune seis",
    previous: "Eelmine", next: "Järgmine", contactLabel: "Kontakt"
  }
} as const;

const civicUpdate = {
  "en": {
    status: chickenCampaignCopy["en"].status,
    latest: "Latest legislative update ↓",
    historical: chickenCampaignCopy["en"].historical,
    evidence: [chickenCampaignCopy["en"].sent, chickenCampaignCopy["en"].verified, chickenCampaignCopy["en"].legislation]
  },
  "et": {
    status: chickenCampaignCopy["et"].status,
    latest: "Viimased menetlusandmed ↓",
    historical: chickenCampaignCopy["et"].historical,
    evidence: [chickenCampaignCopy["et"].sent, chickenCampaignCopy["et"].verified, chickenCampaignCopy["et"].legislation]
  },
  "zh-TW": {
    status: chickenCampaignCopy["zh-TW"].status,
    latest: "最新立法進展 ↓",
    historical: chickenCampaignCopy["zh-TW"].historical,
    evidence: [chickenCampaignCopy["zh-TW"].sent, chickenCampaignCopy["zh-TW"].verified, chickenCampaignCopy["zh-TW"].legislation]
  },
} as const;

export default function ProjectCasePage({ locale, slug }: { locale: ActiveLocale; slug: string }) {
  const t = labels[sourceLocale(locale)];
  const fallbackLocale = contentLocale(locale);
  const projects = getProjects(fallbackLocale);
  const originalProject = locale === "et" && slug === "chickens-no-cages"
    ? estonianChickensProject : getProject(slug, slug==="missing-work"?locale:fallbackLocale);
  if (!originalProject) return null;
  const civic = slug === "chickens-no-cages";
  const update = civicUpdate[sourceLocale(locale)];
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

  return localizedTree((
    <main id="main-content" className={styles.page} lang={locale === "zh-TW" ? "zh-Hant-TW" : locale}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader
        locale={locale}
        active="projects"
        languageLinks={slug === "chickens-no-cages"
          ? ([
              { code: "et", label: "ET", hrefLang: "et", href: civicLanguageRoutes.et },
              { code: "en", label: "EN", hrefLang: "en", href: civicLanguageRoutes.en },
              { code: "zh-TW", label: "繁中", hrefLang: "zh-Hant-TW", href: civicLanguageRoutes["zh-TW"] }
            ] as const).filter((link) => link.code !== locale).map((link) => ({
              href: link.href,
              label: link.label,
              hrefLang: link.hrefLang,
              ariaLabel: "Read this case in " + (link.code === "et" ? "Estonian" : link.code === "en" ? "English" : "Traditional Chinese")
            }))
          : [{
              href: t.otherPrefix + "/" + project.slug,
              label: t.otherLabel,
              hrefLang: locale === "zh-TW" ? "en" : "zh-Hant-TW",
              ariaLabel: locale === "zh-TW" ? "Read this case in English" : "以繁體中文閱讀這個專案"
            }]}
      />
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
          <div className={styles.boundary}><span>05.11.2026 / 23.10.2026</span><p>{update.historical}</p></div>
          <ChickenOutreachTracker locale={locale} catalog={getCatalog(locale,"civic")} />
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
        {slug === "missing-work" && <section className={styles.evidencePanel} aria-labelledby="research-heading">
          <h2 id="research-heading">{missingWork[sourceLocale(locale)].research.title}</h2>
          <ul>{missingWork[sourceLocale(locale)].research.questions.map(question=><li key={question}>{question}</li>)}</ul>
          <p>{missingWork[sourceLocale(locale)].research.method}</p><p>{missingWork[sourceLocale(locale)].research.status}</p>
          <p><Link href="/projects/humanitys-backlog">Humanity&apos;s Backlog ↗</Link></p>
        </section>}
        {["humanitys-backlog","missing-work"].includes(slug) && <LabourResearchLink locale={locale} />}
        {locale === "en" && slug === "haam-jobs" && <ReschedulingCaseLink />}
        <nav className={styles.caseNav} aria-label={locale === "et" ? "Projektide vahel liikumine" : "Project cases"}>
          <Link href={`${t.index}/${previous.slug}`}>← {t.previous}: {previous.name}</Link>
          <Link href={`${t.index}/${next.slug}`}>{t.next}: {next.name} →</Link>
        </nav>
      </section>
      <footer className="site-footer shell">
        <span>© 2026 PROXY SOCIETY MTÜ</span><span>{locale === "et" ? "JUHTUM" : "FIELD SYSTEM"} {project.number} / {projects.length}</span>
        <a href="mailto:hello@proxysociety.org">hello@proxysociety.org</a>
      </footer>
    </main>
  ), locale, getCatalog(locale,"projects"));
}

