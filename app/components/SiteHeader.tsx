import Link from "next/link";
import { canonicalPath, htmlLanguages, languageNames, localePath, localesForPath, type ActiveLocale } from "../localization/locales";

export type SiteLocale = "en" | "zh-TW" | "et";
export type SiteSection = "home" | "projects" | "research" | "cinema" | "contact";
export type LanguageLink = {
  href: string;
  label: string;
  hrefLang: string;
  ariaLabel: string;
};

type Props = {
  locale?: SiteLocale;
  active: SiteSection;
  languageLinks?: LanguageLink[];
  currentPath?: string;
};

const labels = {
  en: { home: "Home", projects: "Projects", research: "Research", cinema: "Cinema", contact: "Contact", menu: "Menu", navigation: "Primary navigation" },
  "zh-TW": { home: "首頁", projects: "專案", research: "研究", cinema: "電影", contact: "聯絡", menu: "選單", navigation: "主要導覽" },
  et: { home: "Avaleht", projects: "Projektid", research: "Uurimistöö", cinema: "Filmiklubi", contact: "Kontakt", menu: "Menüü", navigation: "Põhinavigatsioon" }
} as const;

/** A real, keyboard-operable menu on small screens, with no client JavaScript. */
export default function SiteHeader({ locale = "en", active, languageLinks, currentPath }: Props) {
  const t = labels[locale];
  const isChinese = locale === "zh-TW";
  const home = localePath(locale,"/");
  const items: { key: SiteSection; href: string; label: string }[] = [
    { key: "home", href: home, label: t.home },
    { key: "projects", href: localePath(locale,"/projects"), label: t.projects },
    { key: "research", href: localePath(locale,"/research"), label: t.research },
    { key: "cinema", href: localePath(locale,"/vari"), label: t.cinema },
    { key: "contact", href: localePath(locale,"/contact"), label: t.contact }
  ];

  // Articles without a Chinese translation link to the Chinese research *index*,
  // never falsely implying that a Chinese article translation exists.
  const defaults = {home:"/",projects:"/projects",research:"/research",cinema:"/vari",contact:"/contact"};
  const route = canonicalPath(currentPath ?? languageLinks?.[0]?.href ?? defaults[active]);
  const languages: LanguageLink[] = localesForPath(route).filter(code=>code!==locale).map((code: ActiveLocale)=>({
    href:localePath(code,route),label:languageNames[code],hrefLang:htmlLanguages[code],ariaLabel:languageNames[code]
  }));
  // Preserve an explicitly labelled Chinese overview for articles without a Chinese translation.
  for (const link of languageLinks ?? []) {
    if (canonicalPath(link.href)!==route && !languages.some(item=>item.href===link.href)) languages.push(locale === "et" && link.href === "/zh-tw/research" ? {...link,ariaLabel:"Uurimistöö ülevaade traditsioonilises hiina keeles. Artikli hiinakeelne tõlge pole veel valmis."} : link);
  }

  const links = (
    <>
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className={item.key === "contact" ? "nav-cta" : undefined}
          aria-current={active === item.key ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
      {languages.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="locale-switch"
          hrefLang={link.hrefLang}
          lang={link.hrefLang}
          aria-label={link.ariaLabel}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="site-header shell">
      <Link className="wordmark" href={home} title={locale === "et" ? "Proxy Society avaleht" : isChinese ? "Proxy Society 首頁" : "Proxy Society home"}>
        <span className="mark" aria-hidden="true">P/S</span>
        <span className="wordmark-copy">
          <strong>PROXY SOCIETY</strong>
          <small>{locale === "et" ? "INIMENE / AGENT / ÜHISKOND" : "HUMAN / AGENT / SOCIETY"}</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label={t.navigation}>{links}</nav>
      <details className="mobile-menu">
        <summary>{t.menu}<span aria-hidden="true">☰</span></summary>
        <nav aria-label={t.navigation}>{links}</nav>
      </details>
    </header>
  );
}
