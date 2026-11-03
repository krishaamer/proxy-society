import type { Metadata, Viewport } from "next";
import { htmlLanguages, localePath, pageAlternates, type ActiveLocale } from "./locales";
import "../globals.css";
import "../haam-visual.css";

const descriptions = {
  en:"Proxy Society studies the social rules of AI agents acting on behalf of humans: etiquette, delegated presence, authority, disclosure, reciprocity, and human control.",
  et:"AI tegutseb meie eest. Kuidas seda viisakalt teha? Proxy Society uurib, kuidas säilitada inimese tahe, vastutus ja otsustusõigus, kui AI meid esindab.",
  "zh-TW":"AI 已經開始替我們行動。怎樣才算有禮貌？Proxy Society 研究 AI 代理人禮儀、委託式在場，以及人的決策權。",
};
export function rootMetadata(locale: ActiveLocale): Metadata {
  return {
    metadataBase:new URL("https://proxysociety.org"),
    title:{default:locale === "et" ? "Proxy Society | AI head tavad" : "Proxy Society | AI Agent Etiquette",template:"%s | Proxy Society"},
    description:descriptions[locale],alternates:pageAlternates("/",locale),
    manifest:locale==="et"?"/et/manifest.webmanifest":"/manifest.webmanifest",
    openGraph:{title:"Proxy Society",description:locale==="en"?"AI acts for us now. What is polite?":descriptions[locale],url:"https://proxysociety.org"+localePath(locale,"/"),siteName:"Proxy Society",type:"website",locale:locale==="et"?"et_EE":locale==="zh-TW"?"zh_TW":"en_US"},
    twitter:{card:"summary_large_image",title:"Proxy Society",description:locale==="en"?"AI acts for us now. What is polite?":descriptions[locale]},
  };
}
export const rootViewport: Viewport = {themeColor:"#0f0e0c",colorScheme:"dark"};
export default function RootFrame({locale,children}:{locale:ActiveLocale;children:React.ReactNode}) {
  const skip = locale === "et" ? "Liigu põhisisu juurde" : locale === "zh-TW" ? "跳到主要內容" : "Skip to main content";
  return <html lang={htmlLanguages[locale]}><body><a className="skip-link" href="#main-content">{skip}</a>{children}</body></html>;
}
