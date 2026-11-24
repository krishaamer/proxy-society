import Link from "next/link";
import {canonicalPath, htmlLanguages, languageNames, localePath, localesForPath, sourceLocale, textDirection, type ActiveLocale} from "../localization/locales";
import {getCatalog} from "../localization/catalogs";
import {translatedText} from "../localization/render";

export type SiteLocale=ActiveLocale;
export type SiteSection="home"|"projects"|"research"|"cinema"|"contact";
export type LanguageLink={href:string;label:string;hrefLang:string;ariaLabel:string};
type Props={locale?:SiteLocale;active:SiteSection;languageLinks?:LanguageLink[];currentPath?:string};
const labels={
 en:{home:"Home",projects:"Projects",research:"Research",cinema:"Cinema",contact:"Contact",menu:"Menu",navigation:"Primary navigation"},
 "zh-TW":{home:"首頁",projects:"專案",research:"研究",cinema:"電影",contact:"聯絡",menu:"選單",navigation:"主要導覽"},
 et:{home:"Avaleht",projects:"Projektid",research:"Uurimistöö",cinema:"Filmiklubi",contact:"Kontakt",menu:"Menüü",navigation:"Põhinavigatsioon"},
};

/** Native menus and ordinary same-page language links work without JavaScript. */
export default function SiteHeader({locale="en",active,languageLinks,currentPath}:Props){
 const catalog={...getCatalog(locale,"home"),...getCatalog(locale,"contact")};
 const translate=(value:string)=>translatedText(value,catalog);
 const t=labels[sourceLocale(locale)];
 const defaults={home:"/",projects:"/projects",research:"/research",cinema:"/vari",contact:"/contact"};
 const route=canonicalPath(currentPath??languageLinks?.[0]?.href??defaults[active]);
 const items=Object.entries(defaults).map(([key,path])=>({key:key as SiteSection,href:localePath(locale,path),label:translate(t[key as SiteSection])}));
 const languages=localesForPath(route).filter(code=>code!==locale).map(code=>({href:localePath(code,route),label:languageNames[code],hrefLang:htmlLanguages[code]}));
 // A Chinese overview is explicitly identified when no Chinese article exists.
 for(const link of languageLinks??[]){
  if(canonicalPath(link.href)!==route&&!languages.some(item=>item.href===link.href))languages.push({href:link.href,label:link.label,hrefLang:link.hrefLang});
 }
 // A language change starts a fresh document with its own HTML language and metadata.
 languages.sort((a,b)=>a.label.localeCompare(b.label,"en",{sensitivity:"base"}));
 const choices=languages.length===0 ? <span className="language-current">{translate("Language")}: <bdi lang={htmlLanguages[locale]}>{languageNames[locale]}</bdi></span> : (<details key={locale+":"+route} className="language-menu" title={translate("Choose language")}>
  <summary>
   <span className="language-current">{translate("Language")}: <bdi lang={htmlLanguages[locale]}>{languageNames[locale]}</bdi></span>
   <svg className="language-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
  </summary>
  <ul className="language-options" aria-label={translate("Available languages")}>
   {languages.map(link=><li key={link.href}><a href={link.href} className="locale-switch" hrefLang={link.hrefLang} lang={link.hrefLang} dir={link.hrefLang==="ar"?"rtl":"ltr"}>{link.label}</a></li>)}
  </ul>
 </details>);
 const links=(<>{items.map(item=><Link key={item.key} href={item.href} className={item.key==="contact"?"nav-cta":undefined} aria-current={active===item.key?"page":undefined}>{item.label}</Link>)}{choices}</>);
 const home=localePath(locale,"/");
 return <header className="site-header shell">
  <Link className="wordmark" href={home} dir={textDirection(locale)} title={translate(locale==="et"?"Proxy Society avaleht":locale==="zh-TW"?"Proxy Society 首頁":"Proxy Society home")}>
   <span className="mark" aria-hidden="true">P/S</span><span className="wordmark-copy"><strong dir="ltr" lang="en">PROXY SOCIETY</strong><small>{translate(locale==="et"?"INIMENE / AGENT / ÜHISKOND":"HUMAN / AGENT / SOCIETY")}</small></span>
  </Link>
  <nav className="desktop-nav" aria-label={translate(t.navigation)}>{links}</nav>
  <details key={route} className="mobile-menu"><summary>{translate(t.menu)}<span aria-hidden="true">☰</span></summary><nav aria-label={translate(t.navigation)}>{links}</nav></details>
 </header>;
}

