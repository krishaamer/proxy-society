import Link from "next/link";
import type {ActiveLocale} from "../localization/locales";
const copy = {
 en: ["Who controls work when algorithms manage workers?", "Comparing Estonia, Korea and Jeju: explanation, worker voice and the power to correct a decision.", "READ RESEARCH (EN)"],
 et: ["Kes kontrollib tööd, kui töötajaid juhivad algoritmid?", "Eesti, Korea ja Jeju võrdlus: selgitused, töötajate hääl ning otsuste parandamise võimalus.", "LOE INGLISE KEELES"],
 "zh-TW": ["當演算法管理勞動者，誰掌握工作的決定權？","比較愛沙尼亞、韓國與濟州：解釋、勞動者參與及修正決策的權力。","閱讀英文研究"]
} as const;
export default function LabourResearchLink({locale}:{locale:ActiveLocale}) {
 const lang=locale==="et"||locale==="zh-TW"?locale:"en";
 const [title,description,action]=copy[lang];
 return <section className="section shell" lang={lang==="zh-TW"?"zh-Hant-TW":lang} data-research-fallback={lang!==locale?"en":undefined}><Link className="research-track-card" href="/research/algorithmic-work" hrefLang="en"><strong>{title}</strong><p>{description}</p><span className="research-track-action">{action} ↗</span></Link></section>;
}
