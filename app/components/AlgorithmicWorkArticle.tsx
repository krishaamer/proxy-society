import {Fragment, type ReactNode} from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import styles from "../(en)/research/delegating-a-reschedule/Reschedule.module.css";
import {htmlLanguages, languageNames, localePath, localizeHref, localesForPath, textDirection, type AlgorithmicWorkLocale} from "../localization/locales";
import {getAlgorithmicWorkCopy} from "../localization/algorithmic-work";

const EXTERNAL_URLS: Readonly<Record<string, string>> = {
  estonia: "https://www.riigikogu.ee/en/pressiteated/the-riigikogu-approved-the-reform-of-public-libraries/",
  act: "https://www.riigiteataja.ee/akt/105122026001",
  eu: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02024L2831-20241111",
  foresight: "https://arenguseire.ee/en/news/report-a-fifth-of-ride-hailing-and-courier-service-providers-are-at-a-dead-end-of-their-careers/",
  pipa: "https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029334889",
  pipaRules: "https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000247380",
  ai: "https://www.law.go.kr/lsInfoP.do?lsiSeq=291229",
  labour: "https://moel.go.kr/news/enews/report/enewsView.do?news_seq=20312",
  pending: "https://www.labortoday.co.kr/news/articleView.html?idxno=238370",
  ilo: "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11210%3A0%3A%3ANO%3A%3AP11210_COUNTRY_ID%3A103123",
  jejuCouncil: "https://record.council.jeju.kr/source/view/video.html?angun=3&fidx=3989&pos=163",
  jejuBill: "https://www.news1.kr/local/jeju/6304754",
  jejuOrd4377: "https://ns.service.go.kr/amll?target=1&type=&pageIndex=12937",
  forum: "https://www.jejunews.biz/news/articleView.html?idxno=108104",
  postForum: "https://www.jejusori.net/news/articleView.html?idxno=509184",
  jejuDecember: "https://www.channeljeju.com/news/articleView.html?idxno=204011",
  bolt: "https://bolt.eu/en-ee/support/articles/115002925114/",
  docket: "https://www.riigikogu.ee/tegevus/dokumendiregister/toimik/0c85c27e-1bcd-4edc-a4fb-32a66893b1f3/",
  boltSubmission: "https://www.riigikogu.ee/wp-json/riigikogu/v1/files/a06a94bb-e277-4088-8556-5c6eacae1842/download",
  woltSubmission: "https://www.riigikogu.ee/wp-json/riigikogu/v1/files/bde38ac6-3666-4ada-8045-285b2853ef90/download",
  eaklSubmission: "https://www.riigikogu.ee/wp-json/riigikogu/v1/files/62d4dfa6-fd38-422c-b725-d92eb7947190/download",
  tallinnDrivers: "https://doi.org/10.1007/978-3-031-49147-4_13",
  conditions: "https://arenguseire.ee/raportid/platvormitoo-tegijate-olukord-eestis/",
  fairwork: "https://fair.work/en/fw/publications/fairwork-philippines-2025/",
  grab: "https://fairwork.oii.ox.ac.uk/en/ratings/platforms/philippines-grabfood-express/?y=2025",
  anthology: "https://www.anthologyfest.com/news/the-anthology-asean-architecture-festival",
  bookstop: "https://intramuros.gov.ph/bookstop/",
  wta: "https://www.wtalabs.ph/the-book-stop-project",
  lee: "https://doi.org/10.6092/issn.1561-8048/20869",
  ccBy4: "https://creativecommons.org/licenses/by/4.0/",
  yah: "https://www.yah.quest/",
  sourceRegister: "https://github.com/krishaamer/proxy-society/blob/main/research/algorithmic-work/README.md",
};

function isolateArabicRuns(value: string, keyPrefix: string): ReactNode {
  if (/[\p{L}\p{N}]/u.test(value) && !/[\p{Script=Arabic}]/u.test(value)) {
    return <bdi dir="ltr" key={keyPrefix}>{value}</bdi>;
  }
  const parts = value.split(/([A-Za-z0-9\u00c0-\u024f§]+(?:[ .,:;/%_@+\-–/&()[\]'’]+[A-Za-z0-9\u00c0-\u024f§]+)*)/g);
  return parts.map((part, idx) => (idx % 2 ? <bdi dir="ltr" key={`${keyPrefix}-${idx}`}>{part}</bdi> : part));
}

function renderTextSegment(value: string, locale: AlgorithmicWorkLocale, keyPrefix: string): ReactNode {
  if (!value) return null;
  return locale === "ar" ? isolateArabicRuns(value, keyPrefix) : value;
}

function renderInline(text: string, locale: AlgorithmicWorkLocale): ReactNode {
  const tokens = text.split(/(\[\[[a-zA-Z0-9]+(?:\|[^\]]+)?\]\])/g);
  return tokens.map((part, index) => {
    const match = part.match(/^\[\[([a-zA-Z0-9]+)\|([^\]]+)\]\]$/);
    if (!match) {
      return <Fragment key={`seg-${index}`}>{renderTextSegment(part, locale, `t-${index}`)}</Fragment>;
    }
    const [, tokenKey, label] = match;
    const content = renderTextSegment(label, locale, `l-${index}`);
    if (tokenKey === "em") {
      return <em key={`em-${index}`}>{content}</em>;
    }
    if (tokenKey === "strong") {
      return <strong key={`st-${index}`}>{content}</strong>;
    }
    if (tokenKey === "ko") {
      return locale === "ko" ? label : <span key={`ko-${index}`} lang="ko" dir="ltr">{label}</span>;
    }
    if (tokenKey === "autonomyAnchor") {
      return <a key={`anc-${index}`} href="#autonomy">{content}</a>;
    }
    if (tokenKey === "jejuDelegation") {
      return <Link key={`jd-${index}`} href="/research/agent-code#jeju-delegation" hrefLang="en">{content}</Link>;
    }
    if (tokenKey === "agentCode") {
      return <Link key={`ac-${index}`} href="/research/agent-code" hrefLang="en">{content}</Link>;
    }
    if (tokenKey === "humanitysBacklog") {
      const target = localizeHref("/projects/humanitys-backlog", locale);
      return <Link key={`hb-${index}`} href={target} hrefLang={htmlLanguages[locale]}>{content}</Link>;
    }
    if (tokenKey === "missingWork") {
      const hasLocal = localesForPath("/projects/missing-work").includes(locale);
      const target = localizeHref("/projects/missing-work", locale);
      return <Link key={`mw-${index}`} href={target} hrefLang={hasLocal ? htmlLanguages[locale] : "en"}>{content}</Link>;
    }
    const externalUrl = EXTERNAL_URLS[tokenKey];
    if (externalUrl) {
      return <a key={`ext-${index}`} href={externalUrl}>{content}</a>;
    }
    return content;
  });
}

export default function AlgorithmicWorkArticle({locale}: {locale: AlgorithmicWorkLocale}) {
  const path = "/research/algorithmic-work";
  const copy = getAlgorithmicWorkCopy(locale);
  const researchHref = localePath(locale, "/research");
  const isRtl = textDirection(locale) === "rtl";
  const backArrow = isRtl ? "→ " : "← ";
  const cellStyle = {textAlign: "start" as const};

  return (
    <main id="main-content" className={styles.page} lang={htmlLanguages[locale]} dir={textDirection(locale)}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader locale={locale} active="research" currentPath={path} />
      <header className={`${styles.hero} shell`}>
        <div className={styles.topline}>
          <Link href={researchHref}>{backArrow}{renderTextSegment(copy.hero.backLabel, locale, "back")}</Link>
          <span>{renderTextSegment(copy.hero.kicker, locale, "kicker")}</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <h1 style={{fontSize: "clamp(2.4rem, 5.4vw, 5.6rem)", overflowWrap: "anywhere"}}>
              <span>{renderTextSegment(copy.hero.titleLead, locale, "h1a")}</span>
              <em>{renderTextSegment(copy.hero.titleAccent, locale, "h1b")}</em>
            </h1>
            <p className={styles.subtitle}>{renderTextSegment(copy.hero.subtitle, locale, "sub")}</p>
          </div>
          <aside className={styles.caseCard} aria-label={copy.hero.cardAriaLabel}>
            <span className={styles.eyebrow}>{renderTextSegment(copy.hero.cardEyebrow, locale, "ce")}</span>
            <p>{renderTextSegment(copy.hero.cardSummary, locale, "cs")}</p>
            <dl>
              <div>
                <dt>{renderTextSegment(copy.hero.scopeLabel, locale, "ml")}</dt>
                <dd style={isRtl ? {textAlign: "left"} : undefined}>{renderTextSegment(copy.hero.scopeValue, locale, "mv")}</dd>
              </div>
              <div>
                <dt>{renderTextSegment(copy.hero.updatedLabel, locale, "cl")}</dt>
                <dd style={isRtl ? {textAlign: "left"} : undefined}>
                  <time dateTime="2026-12-24">{renderTextSegment(copy.hero.updatedDate, locale, "cd")}</time>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
        <div className={styles.byline}>
          <span>{renderTextSegment(copy.hero.byline, locale, "by")}</span>
          <span>{languageNames[locale]}</span>
        </div>
      </header>

      <div className={`${styles.intro} shell`}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>{renderTextSegment(copy.intro.eyebrow, locale, "ie")}</span>
          <a href="#work">{renderTextSegment(copy.intro.continueLabel, locale, "ic")}</a>
        </div>
        <div className={styles.introCopy}>
          <p>{renderInline(copy.intro.lead, locale)}</p>
        </div>
      </div>

      <div className={`${styles.articleLayout} shell`}>
        <nav className={styles.contents} aria-label={copy.toc.ariaLabel}>
          <span className={styles.eyebrow}>{renderTextSegment(copy.toc.heading, locale, "th")}</span>
          <ol>
            {copy.toc.items.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{renderTextSegment(label, locale, `toc-${id}`)}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className={styles.prose}>
          <section id="work">
            <h2>{renderTextSegment(copy.work.heading, locale, "wh")}</h2>
            {copy.work.paragraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
          </section>

          <section id="autonomy">
            <h2>{renderTextSegment(copy.autonomy.heading, locale, "ah")}</h2>
            <p>{renderInline(copy.autonomy.intro, locale)}</p>
            <blockquote cite={EXTERNAL_URLS.lee}>
              <p>{renderInline(copy.autonomy.quote, locale)}</p>
            </blockquote>
            <p>{renderInline(copy.autonomy.analysis, locale)}</p>
            <p><small>{renderInline(copy.autonomy.sourceNote, locale)}</small></p>
          </section>

          <section id="estonia">
            <h2>{renderTextSegment(copy.estonia.heading, locale, "eh")}</h2>
            {copy.estonia.paragraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
          </section>

          <section id="bolt">
            <h2>{renderTextSegment(copy.bolt.heading, locale, "bh")}</h2>
            <p>{renderInline(copy.bolt.intro, locale)}</p>
            <h3>{renderTextSegment(copy.bolt.perspectivesHeading, locale, "bph")}</h3>
            {copy.bolt.submissionParagraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
            <h3>{renderTextSegment(copy.bolt.driverSeesHeading, locale, "bdsh")}</h3>
            <p>{renderInline(copy.bolt.supportParagraph, locale)}</p>
            <figure
              style={{border: "1px solid currentColor", padding: "clamp(1rem,3vw,2rem)", margin: "2rem 0"}}
              aria-labelledby="bolt-flow-caption"
            >
              <figcaption id="bolt-flow-caption">
                <strong>{renderTextSegment(copy.bolt.figureTitle, locale, "bft")}</strong>
              </figcaption>
              <ol style={{display: "grid", gap: "1rem", paddingInlineStart: "1.4rem"}}>
                {copy.bolt.figureSteps.map(([stepTitle, stepBody], i) => (
                  <li key={i}>
                    <strong>{renderTextSegment(stepTitle, locale, `bfst-${i}`)}</strong>{" "}
                    {renderInline(stepBody, locale)}
                  </li>
                ))}
              </ol>
            </figure>
            <p>{renderInline(copy.bolt.historyParagraph, locale)}</p>
            <div className={styles.tableWrap}>
              <table aria-label={copy.bolt.tableAriaLabel}>
                <thead>
                  <tr>
                    <th scope="col" style={cellStyle}>{renderTextSegment(copy.bolt.tableHeaders[0], locale, "bth0")}</th>
                    <th scope="col" style={cellStyle}>{renderTextSegment(copy.bolt.tableHeaders[1], locale, "bth1")}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.bolt.tableRows.map(([finding, group], i) => (
                    <tr key={i}>
                      <th scope="row" style={cellStyle}>{renderInline(finding, locale)}</th>
                      <td style={cellStyle}>{renderInline(group, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p><small>{renderInline(copy.bolt.tableSourceNote, locale)}</small></p>
            <p>{renderInline(copy.bolt.surveyComparisonParagraph, locale)}</p>
          </section>

          <section id="korea">
            <h2>{renderTextSegment(copy.korea.heading, locale, "kh")}</h2>
            {copy.korea.paragraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
          </section>

          <section id="jeju">
            <h2>{renderTextSegment(copy.jeju.heading, locale, "jh")}</h2>
            <h3 id="jeju-field-note">{renderTextSegment(copy.jeju.subheading, locale, "jsh")}</h3>
            <p>{renderInline(copy.jeju.firstParagraph, locale)}</p>
            <figure
              id="jeju-forum-photo"
              style={{
                margin: "1.8rem 0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 14rem),1fr))",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <Image
                src="/research/algorithmic-work/jeju-forum.webp"
                alt={copy.jeju.photoAlt}
                width={453}
                height={1200}
                unoptimized
                style={{display: "block", width: "100%", maxWidth: "260px", height: "auto", marginInline: "auto"}}
              />
              <figcaption style={{lineHeight: 1.6}}>
                <strong>{renderTextSegment(copy.jeju.photoCaptionLead, locale, "jpcl")}</strong>
                <br />
                {renderInline(copy.jeju.photoCaptionBody, locale)}
                <br />
                <small>{renderTextSegment(copy.jeju.photoCredit, locale, "jpcr")}</small>
              </figcaption>
            </figure>
            {copy.jeju.remainingParagraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
            <p><small>{renderInline(copy.jeju.sourceNote, locale)}</small></p>
          </section>

          <section id="manila">
            <h2>{renderTextSegment(copy.manila.heading, locale, "mh")}</h2>
            {copy.manila.openingParagraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
            <h3>{renderTextSegment(copy.manila.subheading, locale, "msh")}</h3>
            <p>{renderInline(copy.manila.architectureParagraph, locale)}</p>
            <figure id="manila-book-stop-photo" style={{margin: "1.8rem 0"}}>
              <Image
                src="/research/algorithmic-work/manila-book-stop.webp"
                alt={copy.manila.photoAlt}
                width={1200}
                height={736}
                unoptimized
                style={{display: "block", width: "100%", height: "auto"}}
              />
              <figcaption style={{marginTop: ".8rem", lineHeight: 1.6}}>
                <strong>{renderTextSegment(copy.manila.photoCaptionLead, locale, "mpcl")}</strong>{" "}
                {renderInline(copy.manila.photoCaptionBody, locale)}{" "}
                <small>{renderTextSegment(copy.manila.photoCredit, locale, "mpcr")}</small>
              </figcaption>
            </figure>
            {copy.manila.closingParagraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
          </section>

          <section id="design">
            <h2>{renderTextSegment(copy.design.heading, locale, "dh")}</h2>
            <p>{renderInline(copy.design.intro, locale)}</p>
            <div className={styles.tableWrap}>
              <table aria-label={copy.design.tableAriaLabel}>
                <thead>
                  <tr>
                    <th scope="col" style={cellStyle}>{renderTextSegment(copy.design.tableHeaders[0], locale, "dth0")}</th>
                    <th scope="col" style={cellStyle}>{renderTextSegment(copy.design.tableHeaders[1], locale, "dth1")}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.design.tableRows.map(([capability, question], i) => (
                    <tr key={i}>
                      <th scope="row" style={cellStyle}>{renderInline(capability, locale)}</th>
                      <td style={cellStyle}>{renderInline(question, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{renderInline(copy.design.closing, locale)}</p>
          </section>

          <section id="projects">
            <h2>{renderTextSegment(copy.projects.heading, locale, "ph")}</h2>
            {copy.projects.paragraphs.map((p, i) => (
              <p key={i}>{renderInline(p, locale)}</p>
            ))}
            <p><small>{renderInline(copy.projects.sourceRegisterNote, locale)}</small></p>
          </section>
        </article>
      </div>

      <footer className="site-footer shell">
        <span>© 2026 PROXY SOCIETY MTÜ</span>
        <Link href={researchHref} style={{display: "inline-flex", alignItems: "center", minHeight: "44px"}}>
          {renderTextSegment(copy.footer.backToResearch, locale, "fbr")}
        </Link>
        <a href="mailto:hello@proxysociety.org">hello@proxysociety.org</a>
      </footer>
    </main>
  );
}
