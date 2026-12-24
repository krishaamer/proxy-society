import Link from "next/link";
import {algorithmicWorkLocales, htmlLanguages, localePath, textDirection, type ActiveLocale, type AlgorithmicWorkLocale} from "../localization/locales";

const copy: Record<AlgorithmicWorkLocale, readonly [string, string, string]> = {
 en: ["Who controls work when algorithms manage workers?", "Comparing Estonia, Korea and Jeju: explanation, worker voice and the power to correct a decision.", "READ RESEARCH"],
 et: ["Kes kontrollib tööd, kui töötajaid juhivad algoritmid?", "Eesti, Korea ja Jeju võrdlus: selgitused, töötajate hääl ning otsuste parandamise võimalus.", "LOE UURIMISTÖÖD"],
 "zh-TW": ["當演算法管理勞動者，誰掌握工作的決定權？", "比較愛沙尼亞、韓國與濟州：解釋、勞動者參與及修正決策的權力。", "閱讀研究"],
 ko: ["알고리즘이 노동자를 관리할 때 누가 일의 통제권을 갖는가?", "에스토니아·한국·제주 비교: 설명 요구권, 노동자 참여, 그리고 결정을 바로잡을 권한.", "연구 읽기"],
 nl: ["Wie stuurt het werk wanneer algoritmen werkenden aansturen?", "Estland, Zuid-Korea en Jeju vergeleken: uitleg, inspraak van werkenden en de macht om een besluit te corrigeren.", "LEES ONDERZOEK"],
 ja: ["アルゴリズムが働き手を管理するとき、誰が仕事を統制するのか？", "エストニア・韓国・済州の比較：説明を受ける権利、労働者の参加、決定を是正する権限。", "研究を読む"],
 "zh-CN": ["当算法管理劳动者时，谁掌握工作的控制权？", "比较爱沙尼亚、韩国与济州：解释权、劳动者发声与纠正决定的权力。", "阅读研究"],
 fr: ["Qui contrôle le travail lorsque des algorithmes dirigent les travailleurs ?", "Estonie, Corée du Sud et Jeju : droit à une explication, voix des travailleurs et pouvoir de corriger une décision.", "LIRE LA RECHERCHE"],
 de: ["Wer kontrolliert die Arbeit, wenn Algorithmen Beschäftigte steuern?", "Estland, Südkorea und Jeju im Vergleich: Erklärung, Mitsprache der Beschäftigten und die Befugnis, Entscheidungen zu korrigieren.", "FORSCHUNG LESEN"],
 es: ["¿Quién controla el trabajo cuando los algoritmos gestionan a quienes trabajan?", "Comparación entre Estonia, Corea del Sur y Jeju: explicación, voz laboral y capacidad real de corregir una decisión.", "LEER INVESTIGACIÓN"],
 pt: ["Quem controla o trabalho quando algoritmos gerem quem trabalha?", "Comparação entre Estónia, Coreia do Sul e Jeju: explicação, participação laboral e poder efetivo para corrigir uma decisão.", "LER INVESTIGAÇÃO"],
 ar: ["من يتحكم في العمل عندما تدير الخوارزميات العاملين؟", "مقارنة بين إستونيا وكوريا الجنوبية وجيجو: الحق في التفسير، وصوت العاملين، والقدرة الفعلية على تصحيح القرار.", "اقرأ البحث"],
};

function isLocalized(locale: ActiveLocale): locale is AlgorithmicWorkLocale {
 return (algorithmicWorkLocales as readonly string[]).includes(locale);
}

export default function LabourResearchLink({locale}:{locale:ActiveLocale}) {
 const lang: AlgorithmicWorkLocale = isLocalized(locale) ? locale : "en";
 const [title, description, action] = copy[lang];
 const targetHref = lang === locale ? localePath(locale, "/research/algorithmic-work") : "/research/algorithmic-work";
 const targetLang = htmlLanguages[lang];
 const arrow = lang === "ar" ? "↖" : "↗";
 return (
  <section
   className="section shell"
   lang={targetLang}
   dir={textDirection(lang)}
   data-research-fallback={lang !== locale ? "en" : undefined}
  >
   <Link className="research-track-card" href={targetHref} hrefLang={targetLang}>
    <strong>{title}</strong>
    <p>{description}</p>
    <span className="research-track-action">{action} {arrow}</span>
   </Link>
  </section>
 );
}
