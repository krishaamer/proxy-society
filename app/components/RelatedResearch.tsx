import { localizedTree } from "../localization/render";
import {getCatalog} from "../localization/catalogs";
import {type ActiveLocale} from "../localization/locales";
import Link from "next/link";

export const researchTracks = [
  {
    href: "/human-intent",
    number: "01",
    title: "Maintaining Human Intent",
    description: "What should survive when decisions and actions are delegated to agents and institutions?"
  },
  {
    href: "/architecture",
    number: "02",
    title: "Architecture of Delegated Presence",
    description: "How do buildings, thresholds, and public spaces accommodate people acting through proxies?"
  },
  {
    href: "/proposal",
    number: "03",
    title: "The Architecture of Presence",
    description: "An architectural research proposal on what makes physical presence worth choosing."
  },
  {
    href: "/social-permeability",
    number: "04",
    title: "Social Permeability",
    description: "Mapping the places where architecture makes meaningful encounters between strangers possible."
  }
] as const;

export const researchLanguageLinks = [{
  href: "/zh-tw/research",
  label: "研究導覽（繁中）",
  hrefLang: "zh-Hant-TW",
  ariaLabel: "Traditional Chinese research overview. This article is available in English and Estonian."
}];

export default function RelatedResearch({ current, locale = "en" }: { current?: string; locale?: ActiveLocale }) {
  return localizedTree((
    <section className="section shell related-research" aria-labelledby="related-research-heading">
      <div className="section-heading compact">
        <div>
          <p className="section-kicker">RESEARCH / FIND YOUR NEXT THREAD</p>
          <h2 id="related-research-heading">Continue exploring.</h2>
        </div>
        <Link className="button ghost" href="/research">ALL RESEARCH</Link>
      </div>
      <nav className="related-research-grid" aria-label="Related research articles">
        {researchTracks.filter((track) => track.href !== current).map((track) => (
          <Link key={track.href} className="research-track-card" href={track.href}>
            <span>{track.number} / RESEARCH</span>
            <strong>{track.title}</strong>
            <p>{track.description}</p>
            <span className="research-track-action">READ RESEARCH ↗</span>
          </Link>
        ))}
      </nav>
    </section>
  ), locale, getCatalog(locale,"research"));
}
