import Link from "next/link";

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
};

const labels = {
  en: { home: "Home", projects: "Projects", research: "Research", cinema: "Cinema", contact: "Contact", menu: "Menu", navigation: "Primary navigation" },
  "zh-TW": { home: "首頁", projects: "專案", research: "研究", cinema: "電影", contact: "聯絡", menu: "選單", navigation: "主要導覽" },
  et: { home: "Avaleht (EN)", projects: "Projektid (EN)", research: "Uurimistöö (EN)", cinema: "Filmiklubi (EN)", contact: "Kontakt (EN)", menu: "Menüü", navigation: "Põhinavigatsioon" }
} as const;

/** A real, keyboard-operable menu on small screens, with no client JavaScript. */
export default function SiteHeader({ locale = "en", active, languageLinks }: Props) {
  const t = labels[locale];
  const isChinese = locale === "zh-TW";
  const home = isChinese ? "/zh-tw" : "/";
  const items: { key: SiteSection; href: string; label: string }[] = [
    { key: "home", href: home, label: t.home },
    { key: "projects", href: isChinese ? "/zh-tw/projects" : "/projects", label: t.projects },
    { key: "research", href: isChinese ? "/zh-tw/research" : "/research", label: t.research },
    { key: "cinema", href: isChinese ? "/zh-tw/vari" : "/vari", label: t.cinema },
    { key: "contact", href: isChinese ? "/zh-tw/contact" : "/contact", label: t.contact }
  ];

  // English-only research articles link to the translated research *index*,
  // never falsely implying that the current article has been translated.
  const languages = languageLinks ?? (isChinese
    ? [{ href: "/", label: "EN", hrefLang: "en", ariaLabel: "English homepage" }]
    : [{ href: "/zh-tw", label: "繁中首頁", hrefLang: "zh-Hant-TW", ariaLabel: "Traditional Chinese homepage" }]);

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
      <Link className="wordmark" href={home} aria-label={isChinese ? "Proxy Society 首頁" : "Proxy Society home"}>
        <span className="mark" aria-hidden="true">P/S</span>
        <span className="wordmark-copy">
          <strong>PROXY SOCIETY</strong>
          <small>HUMAN / AGENT / SOCIETY</small>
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
