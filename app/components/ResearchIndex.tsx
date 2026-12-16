import { localizedTree } from "../localization/render";
import {getCatalog} from "../localization/catalogs";
import {contentLocale, type ActiveLocale} from "../localization/locales";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import { researchTracks } from "./RelatedResearch";
import ReschedulingCaseLink from "./ReschedulingCaseLink";
import DelegatedCorrespondenceCaseLink from "./DelegatedCorrespondenceCaseLink";
import AgentCodeCaseLink from "./AgentCodeCaseLink";

type Locale = ActiveLocale;

const content = {
  en: {
    lang: "en",
    kicker: "RESEARCH ATLAS / OPEN THREADS",
    title: "Research",
    accent: "/ questions in motion",
    intro: "A map of Proxy Society's developing research. From individual intention to social protocols, architectural thresholds and the value of being present together.",
    status: "FIELD: HUMAN / AGENT / BUILT ENVIRONMENT",
    tracks: "Research directions",
    tracksLead: "These essays are propositions and research materials, not settled findings. Follow the questions across connected fields.",
    open: "READ RESEARCH",
    languageNote: "",
    foundations: "Start with the foundations",
    foundationsLead: "The etiquette lab and intellectual lineage introduce the social problem. The field projects show how the questions become practical.",
    foundationsItems: [
      { href: "/", title: "AI etiquette", copy: "Start with the problem of delegated action and social meaning." },
      { href: "/#principles", title: "Working principles", copy: "Six early norms for authority, attention, disclosure and handoff." },
      { href: "/#research", title: "Intellectual lineage", copy: "Trace ideas that predate today's AI agents." },
      { href: "/projects", title: "Field projects", copy: "See the questions tested against real systems and cases." }
    ]
  },
  "zh-TW": {
    lang: "zh-Hant-TW",
    kicker: "研究導覽 / 持續探索",
    title: "研究",
    accent: "/ 持續發展的問題",
    intro: "這是 Proxy Society 的研究地圖，從個人意圖、AI 代理人的社會規範，到建築空間、人際相遇，以及親自在場的價值。",
    status: "領域：人類 / AI 代理人 / 建成環境",
    tracks: "研究方向",
    tracksLead: "以下文章是持續發展中的研究命題，並非已經驗證的結論。研究文章目前以英文撰寫。",
    open: "閱讀英文研究",
    languageNote: "英文全文",
    foundations: "從核心概念開始",
    foundationsLead: "AI 禮儀與思想脈絡說明問題從何而來；實作專案則呈現這些提問如何進入真實世界。",
    foundationsItems: [
      { href: "/zh-tw#etiquette", title: "AI 代理人禮儀", copy: "從委託式行動與社會意義開始思考。" },
      { href: "/zh-tw#principles", title: "六項暫定原則", copy: "關於授權、注意力、揭露與交還人類決策權。" },
      { href: "/zh-tw#research", title: "思想脈絡", copy: "回顧 AI 代理人誕生之前的相關概念。" },
      { href: "/zh-tw/projects", title: "實作專案", copy: "看看這些提問如何在真實系統中接受檢驗。" }
    ]
  }
} as const;

const trackTranslations: Record<string, { title: string; copy: string }> = {
  "/human-intent": { title: "保存人類意圖", copy: "當決策與行動委託給 AI 或機構後，哪些人類意圖必須繼續受到保障？" },
  "/architecture": { title: "委託式在場的建築", copy: "建築、出入口與公共空間，如何容納透過代理人參與社會的人？" },
  "/proposal": { title: "在場的建築", copy: "一份關於實體在場的價值，以及人性化空間的建築研究提案。" },
  "/social-permeability": { title: "社會滲透性", copy: "探索哪些空間條件能促成陌生人之間有意義的相遇。" }
};

export default function ResearchIndex({ locale }: { locale: Locale }) {
  const t = content[contentLocale(locale)];
  const isChinese = locale === "zh-TW";

  return localizedTree((
    <main id="main-content" className="research-index" lang={t.lang}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader
        locale={locale}
        active="research"
        languageLinks={[isChinese
          ? { href: "/research", label: "EN", hrefLang: "en", ariaLabel: "Read research index in English" }
          : { href: "/zh-tw/research", label: "繁中", hrefLang: "zh-Hant-TW", ariaLabel: "以繁體中文閱讀研究導覽" }]}
      />
      <section className="hero shell">
        <div className="hero-status">
          <span className="eyebrow">{t.kicker}</span>
          <span className="system-status">{t.status}</span>
        </div>
        <div className="hero-copy-grid">
          <h1><span>{t.title}</span><em>{t.accent}</em></h1>
          <div className="hero-sidecopy"><p>{t.intro}</p></div>
        </div>
      </section>
      <section className="section shell" aria-labelledby="research-tracks-heading">
        <div className="section-heading">
          <div><p className="section-kicker">01 / RESEARCH PROGRAM</p><h2 id="research-tracks-heading">{t.tracks}</h2></div>
          <p>{t.tracksLead}</p>
        </div>
        <nav className="research-track-grid" aria-label={isChinese ? "研究文章" : "Research articles"}>
          {researchTracks.map((track) => {
            const translation = trackTranslations[track.href];
            return (
              <Link className="research-track-card" href={track.href} hrefLang="en" lang={isChinese ? "zh-Hant-TW" : "en"} key={track.href}>
                <span>{track.number} / {isChinese ? t.languageNote : "OPEN RESEARCH"}</span>
                <strong>{isChinese ? translation.title : track.title}</strong>
                {isChinese && <small lang="en">{track.title}</small>}
                <p>{isChinese ? translation.copy : track.description}</p>
                <span className="research-track-action">{t.open} ↗</span>
              </Link>
            );
          })}
        </nav>
      </section>
      {locale === "en" && <AgentCodeCaseLink />}
      {locale === "en" && <section className="section shell"><p className="section-kicker">CROSS-PROJECT RESEARCH / STABILITY 3000</p><Link href="/research/ecological-stewardship" className="research-track-card"><strong>Delegated ecological stewardship</strong><p>How can ecological commitments survive institutional turnover, delegation and changing technology?</p><span className="research-track-action">READ PROPOSITION ↗</span></Link></section>}
      {locale === "en" && <><div className="section shell"><DelegatedCorrespondenceCaseLink /></div><div className="section shell"><ReschedulingCaseLink /></div><div className="section shell"><Link className="research-track-card" href="/research/where-does-consent-go"><strong>When the interface disappears, where does consent go?</strong><p>A calendar invitation viewed from the recipient’s side.</p><span className="research-track-action">READ FIELD NOTE ↗</span></Link></div></>}
      <section className="section shell" aria-labelledby="research-foundations-heading">
        <div className="section-heading">
          <div><p className="section-kicker">02 / BACKGROUND & PRACTICE</p><h2 id="research-foundations-heading">{t.foundations}</h2></div>
          <p>{t.foundationsLead}</p>
        </div>
        <nav className="research-foundations" aria-label={isChinese ? "核心概念與專案" : "Research foundations"}>
          {t.foundationsItems.map((item) => (
            <Link href={item.href} key={item.href}><strong>{item.title}</strong><span>{item.copy}</span><b aria-hidden="true">↗</b></Link>
          ))}
        </nav>
      </section>
      <footer className="site-footer shell">
        <span>© 2026 PROXY SOCIETY MTÜ</span>
        <span>{isChinese ? "研究與設計 / 愛沙尼亞" : "RESEARCH & DESIGN / ESTONIA"}</span>
        <a href="mailto:hello@proxysociety.org">hello@proxysociety.org</a>
      </footer>
    </main>
  ), locale, getCatalog(locale,"research"));
}

