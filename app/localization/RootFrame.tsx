import type {Metadata,Viewport} from "next";
import {htmlLanguages,openGraphLanguages,localePath,pageAlternates,textDirection,type ActiveLocale} from "./locales";
import {getCatalog} from "./catalogs";
import {translatedText} from "./render";
import "../globals.css";
import "../haam-visual.css";
import "./languages.css";
import "./script-fonts.css";

const englishDescription="Proxy Society studies the social rules of AI agents acting on behalf of humans: etiquette, delegated presence, authority, disclosure, reciprocity, and human control.";
const originalDescriptions={
 et:"AI tegutseb meie eest. Kuidas seda viisakalt teha? Proxy Society uurib, kuidas säilitada inimese tahe, vastutus ja otsustusõigus, kui AI meid esindab.",
 "zh-TW":"AI 已經開始替我們行動。怎樣才算有禮貌？Proxy Society 研究 AI 代理人禮儀、委託式在場，以及人的決策權。",
};
export function rootMetadata(locale:ActiveLocale):Metadata {
 const catalog=getCatalog(locale,"home");
 const description=locale==="et"||locale==="zh-TW"?originalDescriptions[locale]:translatedText(englishDescription,catalog);
 const title=locale==="et"?"Proxy Society | AI head tavad":locale==="zh-TW"?"Proxy Society | AI 代理人禮儀":translatedText("Proxy Society | AI Agent Etiquette",catalog);
 const socialDescription=locale==="en"?"AI acts for us now. What is polite?":description;
 return {
  metadataBase:new URL("https://proxysociety.org"),title:{default:title,template:"%s | Proxy Society"},description,
  alternates:pageAlternates("/",locale),manifest:locale==="en"||locale==="zh-TW"?"/manifest.webmanifest":`/${locale.toLowerCase()}/manifest.webmanifest`,
  openGraph:{title:"Proxy Society",description:socialDescription,url:"https://proxysociety.org"+localePath(locale,"/"),siteName:"Proxy Society",type:"website",locale:openGraphLanguages[locale]},
  twitter:{card:"summary_large_image",title:"Proxy Society",description:socialDescription},
 };
}
export const rootViewport:Viewport={themeColor:"#0f0e0c",colorScheme:"dark"};
export default function RootFrame({locale,children}:{locale:ActiveLocale;children:React.ReactNode}) {
 const skip=locale==="zh-TW"?"跳到主要內容":translatedText("Skip to main content",getCatalog(locale,"home"));
 return <html lang={htmlLanguages[locale]} dir={textDirection(locale)}><body><a className="skip-link" href="#main-content">{skip}</a>{children}</body></html>;
}
