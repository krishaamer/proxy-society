import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import redress from "./Redress.module.css";
import styles from "../delegating-a-reschedule/Reschedule.module.css";

const path = "/research/agent-code";
const title = "Who did the agent act for?";
const description = "One traffic camera in Jeju led to 831 excessive fines. We propose four safeguards for Estonia’s agent code to help people who may never know to complain.";
const url = "https://www.proxysociety.org" + path;
const bill = "https://www.riigikogu.ee/tegevus/eelnoud/3257efe0-f7c9-42c1-bf63-bb9b4c5188ec/avaliku-teabe-seaduse-taiendamise-seadus-agendikood/";
const firstReadingVideo = "https://www.youtube.com/watch?v=t5rhXaXkxxY&t=15026s";
const opinions = bill + "arvamused/";
const files = "https://www.riigikogu.ee/wp-json/riigikogu/v1/files/";
const draft = files + "ffa3ca9d-6e33-408a-af2c-b9b914206f4d/download";
const consultation = files + "196f4710-a2fc-44db-b914-ec3e7be683e4/download";
const asOpinion = files + "c847de41-9230-48cf-8ca0-2f65cbde0a29/download";
const opinion = files + "4cedbfef-0f11-43af-b08b-cd97747f4e12/download";
const jtOpinion = files + "e610bf5b-94d9-4cf2-b788-ebc35f1caae8/download";
const vOpinion = files + "f694c1ac-cab3-405c-aee4-8454cf5f4b15/download";
const axokeyOpinion = files + "87ff54c3-6bdf-4290-a823-047892ebdce5/download";
const axokeyRegister = "https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/5be2cc2a-ff48-4e43-a75e-2039491c1daf/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { en: url, "x-default": url } },
  openGraph: { title: title + " | Proxy Society", description, url, type: "article", publishedTime: "2026-12-10", modifiedTime: "2026-12-30" },
};

type Comparison = {
  name: string; scope: string; law: string; href: string; copy: string;
  related?: { label: string; href: string; copy?: string };
};

const comparisons: Comparison[] = [
  {
    "name": "China",
    "scope": "Closest identifier comparison · proposed technical standard",
    "law": "SAMR project: Artificial intelligence — Agent identity code",
    "href": "https://std.samr.gov.cn/gb/search/gbDetailed?id=568F089F931417B5E06397BE0A0A4AAA",
    "copy": "China published a proposal for a mandatory standard on assigning and managing AI agent identifiers for public services, with a public notice period from 2 December 2026 to 1 January 2027. The published scope focuses on identifying the agent. It does not state that its action is legally the action of a linked person.",
    "related": {
      "label": "Separate guidance already issued: GB/Z 185.2-2026",
      "href": "https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11B33B7532093ED660305B2BF4940A12"
    }
  },
  {
    "name": "European Union",
    "scope": "Verifiable mandates · regulation in force",
    "law": "European Digital Identity Framework, Art. 45e and Annex VI",
    "href": "https://eur-lex.europa.eu/eli/reg/2024/1183/oj",
    "copy": "The framework includes powers and mandates to represent people or legal entities among attributes whose authenticity can be checked against relevant authentic sources, where the conditions apply. This is a way to verify a mandate, not a law assigning IDs to AI agents."
  },
  {
    "name": "South Africa",
    "scope": "Attribution",
    "law": "Electronic Communications and Transactions Act, § 25(c)",
    "href": "https://www.gov.za/sites/default/files/gcis_document/201409/a25-02.pdf#page=17",
    "copy": "An automated data message counts as the originator’s if the system was programmed by or for them to operate automatically, unless it is shown that the system did not properly execute that programming."
  },
  {
    "name": "United Arab Emirates",
    "scope": "Attribution and acknowledgment of receipt",
    "law": "Federal Decree-Law 46/2021, Arts. 11–13",
    "href": "https://uaelegislation.gov.ae/en/legislations/1539/download",
    "copy": "The law distinguishes recognition of automated contracts, attribution of electronic documents and acknowledgment of receipt. An acknowledgment can evidence receipt without acknowledging the document’s contents. Proof of delivery is separate from proof that the requested action was carried out."
  },
  {
    "name": "United States",
    "scope": "Contract validity",
    "law": "Federal E-SIGN Act, 15 U.S.C. § 7001(h)",
    "href": "https://uscode.house.gov/us/usc/119-124/t15/s7001/",
    "copy": "For covered transactions, involving an electronic agent does not by itself invalidate a contract or record, provided the agent’s action is legally attributable to the person to be bound. The provision presupposes attribution rather than establishing who authorized the action."
  },
  {
    "name": "Singapore",
    "scope": "Contract validity and input correction",
    "law": "Electronic Transactions Act, §§ 15–16",
    "href": "https://sso.agc.gov.sg/Act/ETA2010?ProvIds=P12-",
    "copy": "A contract is not invalid solely because no person reviewed each automated step. A separate provision allows conditional withdrawal of the portion of a message containing a person’s input error if the other party’s automated system gave no chance to correct it. It is not a general right to reverse an AI error."
  },
  {
    "name": "South Korea",
    "scope": "Disclosure and oversight",
    "law": "AI Basic Act, Arts. 31 and 34",
    "href": "https://www.law.go.kr/lsInfoP.do?chrClsCd=010203&lsiSeq=282791&urlMode=engLsInfoR&viewCls=engLsInfoR",
    "copy": "Providers must give advance notice for covered high-impact or generative AI products and services. High-impact AI operators also have duties concerning risk management, user protection, explanations and human oversight. The duties do not identify the human on whose behalf an agent acts.",
    "related": {
      "label": "Separate redress rule: PIPA Art. 37-2",
      "href": "https://www.law.go.kr/lsInfoP.do?lsiSeq=270351&urlMode=engLsInfoR&viewCls=engLsInfoR",
      "copy": "Korea’s privacy law also provides for explanations and, in defined cases, objections to fully automated personal-data decisions. It excludes automatic administrative dispositions under Article 20 of the Framework Act on Administration, so it is not a general public-service appeal."
    }
  },
  {
    "name": "UNCITRAL",
    "scope": "International model law, not binding on its own",
    "law": "Model Law on Automated Contracting (2024), Arts. 7–8",
    "href": "https://uncitral.un.org/en/mlac",
    "copy": "For contracting parties, Article 7 looks first to their agreed attribution procedure. The fallback looks to the person using the automated system for that purpose. Under optional Article 8, unless the parties agree otherwise, a counterparty cannot rely on an attributed action if it was not reasonably foreseeable by the party it is attributed to and the counterparty knew or reasonably should have known it was unexpected. The rule does not allocate the burden of proof and is not an administrative appeal."
  }
];
const authorityAndRedress: { title: string; entries: Comparison[] }[] = [
  {
    "title": "Identity and permission before an agent acts",
    "entries": [
      {
        "name": "Netherlands",
        "scope": "Operational human delegation · not an AI law",
        "law": "DigiD Authorisation",
        "href": "https://www.digid.nl/en/apply-and-activate/authorisation",
        "copy": "A person can authorize someone else for a specific task and period. The representative uses their own credentials, and affiliated providers can receive proof that a specific authorization registration is valid. This does not establish how to undo an act already taken.",
        "related": {
          "label": "DigiD: what proof the provider receives",
          "href": "https://www.digid.nl/en/about-digid/privacy"
        }
      },
      {
        "name": "Singapore",
        "scope": "Parliamentary proposal · 4 November 2026",
        "law": "National Digital Identity Infrastructure for AI Agents",
        "href": "https://openhansard.sg/reports/matter-adj-3062",
        "copy": "MP Tin Pei Ling proposed a way to verify an agent’s identity, accountable owner and mandate. The government is exploring how to make those checks work across organisations; GovTech’s internal registry in development serves public agencies and is separate. The debate did not enact a nationwide registry.",
        "related": {
          "label": "GovTech: public-sector registry context",
          "href": "https://www.tech.gov.sg/10yearsofgovtech/"
        }
      },
      {
        "name": "Singapore",
        "scope": "Financial-sector proposal · not a binding rule",
        "law": "Monetary Authority of Singapore: SAFR",
        "href": "https://www.mas.gov.sg/news/speeches/2026/building-trusted-foundations-for-digital-finance",
        "copy": "Safeguards for Agentic Finance at Runtime proposes checking an agent’s identity and whether each proposed action falls within the user’s mandate before execution, then keeping an audit record. It is not a public-service complaints procedure.",
        "related": {
          "label": "MAS and industry: July 2026 white paper announcement",
          "href": "https://www.mas.gov.sg/news/media-releases/2026/mas-partners-industry-to-develop-safeguards-for-ai-agents-in-finance"
        }
      }
    ]
  },
  {
    "title": "Disputed actions and who supplies the evidence",
    "entries": [
      {
        "name": "European Union and Estonia",
        "scope": "Payment law · in force",
        "law": "PSD2, Arts. 72–73",
        "href": "https://eur-lex.europa.eu/legal-content/en/ALL/?uri=CELEX%3A32015L2366",
        "copy": "A provider’s record that a payment instrument was used does not by itself necessarily prove consent. The provider has to show authentication and proper recording; the directive sets a refund process for unauthorized payments, subject to its conditions and exceptions. Estonia implements these rules in its Law of Obligations Act, including § 733⁴. This does not apply to an ordinary appointment booking.",
        "related": {
          "label": "Estonia: implementing act",
          "href": "https://www.riigiteataja.ee/akt/107122017001"
        }
      },
      {
        "name": "United Kingdom",
        "scope": "Payment law · in force",
        "law": "Payment Services Regulations 2017, regs. 75–76",
        "href": "https://www.legislation.gov.uk/uksi/2017/752/regulation/75",
        "copy": "A recorded use of the instrument is not necessarily enough to prove authorization. Separate provisions govern refunds and restoration of the account where an executed payment was unauthorized.",
        "related": {
          "label": "Regulation 76: remedy and conditions",
          "href": "https://www.legislation.gov.uk/uksi/2017/752/regulation/76"
        }
      },
      {
        "name": "United States",
        "scope": "Consumer electronic transfers · federal regulation",
        "law": "Regulation E, 12 CFR § 1005.11",
        "href": "https://www.consumerfinance.gov/rules-policy/regulations/1005/11/",
        "copy": "An unauthorized electronic fund transfer can trigger the financial institution’s duty to investigate, report its findings and correct a confirmed error under specified deadlines and conditions. This is distinct from E-SIGN’s rule on contract validity."
      },
      {
        "name": "Australia",
        "scope": "Electronic contracting · federal statute",
        "law": "Electronic Transactions Act 1999, §§ 15C–15D",
        "href": "https://www.legislation.gov.au/C2004A00553/2025-12-05/2025-12-05/text/original/epub/OEBPS/document_1/document_1.html",
        "copy": "Automated contract formation does not require review by a natural person. A narrow withdrawal provision applies when a person makes an input error and the other party’s automated system offers no chance to correct it. It is not a general right to reverse what an agent does."
      },
      {
        "name": "Estonia",
        "scope": "Existing administrative and civil law · scope depends on the act",
        "law": "Administrative Procedure Act, §§ 71–73 and 85",
        "href": "https://www.riigiteataja.ee/en/akt/513032023002",
        "copy": "A person can challenge qualifying administrative acts or measures under the existing framework. General civil law separately addresses transactions without or beyond authority. Neither source alone establishes which route applies to an agent’s disputed appointment booking under 1092 SE.",
        "related": {
          "label": "General Part of the Civil Code Act, §§ 115 and 128–129",
          "href": "https://www.riigiteataja.ee/en/akt/523012025003"
        }
      }
    ]
  },
  {
    "title": "Challenging an automated decision about you",
    "entries": [
      {
        "name": "France",
        "scope": "Public administration law · in force",
        "law": "Code des relations entre le public et l’administration, Arts. L311-3-1 and R311-3-1-2",
        "href": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000031366350/LEGISCTA000031367694/",
        "copy": "An individual administrative decision based on algorithmic processing must give notice. On request, the administration must explain the algorithm’s role, data sources, relevant parameters and operations in an intelligible form, subject to legally protected secrets. This is about the authority’s own decision, not a citizen’s agent or a reversal right."
      },
      {
        "name": "United Kingdom",
        "scope": "Data protection law · in force",
        "law": "UK GDPR Art. 22C, introduced by the Data (Use and Access) Act 2025, § 80",
        "href": "https://www.legislation.gov.uk/ukpga/2025/18/section/80",
        "copy": "For covered significant decisions based solely on automated processing, safeguards include information, a chance to make representations, human intervention and the ability to contest. This addresses someone else’s decision about you, not your own agent exceeding its instructions."
      },
      {
        "name": "Québec",
        "scope": "Provincial private-sector privacy law · in force",
        "law": "Act respecting the protection of personal information in the private sector, § 12.1",
        "href": "https://www.legisquebec.gouv.qc.ca/en/pdf/cs/P-39.1.pdf#page=9",
        "copy": "For an exclusively automated decision based on personal information, the person must be informed. They can request the information used and principal factors, seek correction of the information, and present observations to someone able to review the decision."
      },
      {
        "name": "Canada",
        "scope": "Federal administrative policy · not a statute",
        "law": "Directive on Automated Decision-Making: scope and obligations",
        "href": "https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/automated-decision-making/guide-scope-directive-automated-decision-making.html",
        "copy": "Federal departments must provide recourse for decisions covered by the directive. Its scope can include partial automation that assists administrative decisions; it is not a nationwide agent mandate law."
      },
      {
        "name": "Brazil",
        "scope": "Data protection law · in force",
        "law": "Lei Geral de Proteção de Dados Pessoais, Art. 20",
        "href": "https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm",
        "copy": "A person can request review of a solely automated decision based on personal data that affects their interests, and obtain information on the criteria and procedures subject to statutory limits. The provision does not generally guarantee that a human conducts the review."
      }
    ]
  }
];

const layers = [
  [
    "Attribution",
    "Whose action is this?",
    "The proposed code links it to a person. The code is not itself authentication or evidence of permission."
  ],
  [
    "Authorization",
    "Was the agent allowed to do this?",
    "Record the instruction and its limits: for instance, check available times but do not book."
  ],
  [
    "Outcome",
    "What did the service actually do?",
    "Keep the service’s confirmation or rejection and a reference someone can use to check or correct the record."
  ]
];

export default function AgentCodeResearch() {
  return (
    <main id="main-content" className={styles.page}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader locale="en" active="research" currentPath={path} />
      <header className={`${styles.hero} shell`}>
        <div className={styles.topline}><Link href="/research">← Research</Link><span>Policy comparison / AI delegation</span></div>
        <div className={styles.heroGrid}>
          <div>
            <h1 style={{fontSize:"clamp(2.8rem, 6.5vw, 6.6rem)", overflowWrap:"anywhere"}}><span>Who did the </span><em>agent act for?</em></h1>
            <p className={styles.subtitle}>Estonia’s proposed <i lang="et">agendikood</i> and the case for proactive redress.</p>
          </div>
          <aside className={styles.caseCard} aria-label="Estonia’s bill at a glance">
            <span className={styles.eyebrow}>Estonia / 1092 SE</span>
            <p>The proposal would link a software-mediated action to a person. It explicitly says the code does not prove authorization.</p>
            <dl><div><dt>Status</dt><dd>Awaiting second reading</dd></div><div><dt>Checked</dt><dd><time dateTime="2026-12-30">30 December 2026</time></dd></div></dl>
          </aside>
        </div>
        <div className={styles.byline}><span>Proxy Society research · Developed with AI assistance</span><a href="#eesti-keeles" lang="et" className={redress.translationLink}>Ettepanek eesti keeles ↓</a></div>
      </header>
      <div className={`${styles.intro} shell`}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>Our proposal</span>
          <a href="#four-safeguards">Four safeguards <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.introCopy}>
          <p>How do you challenge a mistake you don’t know about?</p>
          <p>One person sees one decision. A public office can see the same mistake across hundreds of cases. We propose that the office check who else was affected, contact each person straight away and start putting things right without waiting for a complaint.</p>
        </div>
      </div>
      <div className={`${styles.articleLayout} shell`}>
        <nav className={`${styles.contents} ${redress.index}`} aria-label="On this page">
          <span className={styles.eyebrow}>On this page</span>
          <ol>
            <li><a href="#proactive-redress">Jeju’s traffic camera</a></li>
            <li><a href="#four-safeguards">Our four safeguards</a></li>
            <li><a href="#redress-update">A lost appointment</a></li>
            <li><a href="#opinions">Five public opinions</a></li>
            <li><a href="#jeju-delegation">Jeju human rights forum</a></li>
            <li><a href="#estonia">What Estonia proposes</a></li>
            <li><a href="#first-reading">A question for MPs</a></li>
            <li><a href="#december-opinion">DigitalTrade4.EU</a></li>
            <li><a href="#payment-conditions">Conditional payments</a></li>
            <li><a href="#world">Global comparisons</a></li>
            <li><a href="#authority-and-redress">Authority and redress</a></li>
            <li><a href="#receipts">Three records to keep</a></li>
          </ol>
        </nav>
        <article className={styles.prose}>
          <section id="proactive-redress" aria-labelledby="proactive-redress-heading">
            <span className={styles.eyebrow}><time dateTime="2026-12-30">30 December 2026</time> · Jeju Island, South Korea</span>
            <h2 id="proactive-redress-heading">One camera, 831 fines set too high</h2>
            <p>At a junction in Seogwipo, a traffic camera on an ordinary road had been <a href="https://mobile.newsis.com/view/NISX20240607_0002764029" hrefLang="ko">configured for a school zone</a>. For a passenger car, running a red light there drew a fine of ₩130,000 instead of ₩70,000.</p>
            <p>The camera began operating in April 2023. Jeju police <a href="https://www.yna.co.kr/view/AKR20240607059300056" hrefLang="ko">found the mistake during an internal check</a> in May 2024. By then, people had already paid about 700 of the 831 excessive fines. In June, police announced plans to notify those who had paid, refund the excess and recalculate the unpaid fines.</p>
            <dl className={redress.timing}>
              <div>
                <dt>60 days</dt>
                <dd>Usual time to object in writing after receiving a formal fine notice under <a href="https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=70556&key=9&type=part">Article 20(1)</a>.</dd>
              </div>
              <div>
                <dt>Over a year</dt>
                <dd>Time from the camera going into service to police finding the wrong setting.</dd>
              </div>
            </dl>
            <p>The amount was on the notice. The reason it was wrong could come to light long after the objection period. The reports document how long it took to discover the error. They give no figures for how long police took to answer individual objections.</p>
            <p>Jeju’s case involved automated traffic enforcement. Estonia’s bill concerns software acting on someone’s behalf. In either case, the public office can check other records for the same mistake. <a href="#four-safeguards">We propose a duty to do so.</a></p>
          </section>
          <section id="four-safeguards" aria-labelledby="four-safeguards-heading">
            <span className={styles.eyebrow}>Proxy Society · Proposal for 1092 SE</span>
            <h2 id="four-safeguards-heading">Four safeguards for timely redress</h2>
            <p>Estonia’s <a href={draft}>draft § 43¹¹</a> would count an action taken with your agent code as yours. The code alone cannot prove you gave permission. We propose adding paragraphs 7–10 for public authorities that accept these actions. The <a href={bill}>bill is awaiting its second reading</a>.</p>
            <ol className={redress.safeguards} start={7} aria-label="Proposed paragraphs of section 43¹¹">
              <li>
                <strong>Reach the authority directly.</strong> Report an action you never authorized or one that exceeded your instructions, without going back through the same software. The office should immediately confirm when it received your report.
              </li>
              <li>
                <strong>Intervene while there’s still time.</strong> The office should assess the risk of delay immediately and provide human review on request. It should take proportionate steps within its powers, respecting other people’s rights and the public interest, while responsibility is still being established.
              </li>
              <li>
                <strong>Leave enough time to act.</strong> The office should promptly explain what it did or why it could not intervene, what you can do next and how and when to appeal. A response five minutes before a deadline is little help if you need half an hour to get there.
              </li>
              <li>
                <strong>Act without waiting for a complaint.</strong> When there are grounds to suspect a mistake or an unauthorized action, check related cases. Contact each person as soon as they are identified, even while the search continues. Give them the same urgent help. Once an error is confirmed, start correcting it and remedying its unlawful consequences immediately.
              </li>
            </ol>
            <h3>What would proactive redress look like?</h3>
            <p>In <a href={opinion}>DigitalTrade4.EU’s example on page 10</a>, software withdraws an application when asked to check its status. If the office finds that error once, who checks the other withdrawals? Can the office reach those applicants in time for them to confirm their intentions or reapply?</p>
            <p><strong>What we would measure.</strong> Table 12 of that opinion proposes tracking the time from a challenge to a reasoned response. We would also measure how long it took from discovering the error to notifying each affected person, and how much time each had left to act.</p>
            <details lang="et" className={redress.estonian}>
              <summary>Jeju juhtum ja meie neli ettepanekut eesti keeles</summary>
              <h3 id="eesti-keeles">Kes tegutseb, kui inimene veast ei tea?</h3>
              <p>Jeju saarel määras politsei ühe liikluskaamera seadistusvea tõttu 831 liiga suurt trahvi. Viga avastati üle aasta hiljem. Selleks ajaks oli ligi 700 trahvi juba tasutud. Kirjaliku vastuväite esitamiseks oli üldjuhul 60 päeva trahviteate kättesaamisest.</p>
              <p>Kui asutus avastab vea enne inimest, peab ta tegutsema oma algatusel. Esimese inimese teavitamisega ei tohi oodata, kuni viimanegi on leitud.</p>
              <p>Proxy Society MTÜ teeb ettepaneku täiendada <a href={draft}>eelnõuga 1092 SE</a> avaliku teabe seadusesse lisatavat § 43¹¹ lõigetega 7–10 järgmises sõnastuses.</p>
              <p>(7) Kui haldusorgan võimaldab riigi infosüsteemis teha toiminguid agendikoodi kasutades, peab füüsiline isik saama haldusorganile vahetult teatada, et tema agendikoodi kasutades on tehtud toiming tema loata või tema antud loa piire ületades. Teate esitamiseks ei või nõuda selle tarkvaralise lahenduse kasutamist, mille kaudu toiming tehti. Haldusorgan kinnitab viivitamata teate kättesaamist, märkides teate saabumise aja.</p>
              <p>(8) Haldusorgan hindab teate saamisel kohe, kas viivituse tõttu võib isiku õiguse teostamine või kohustuse täitmine muutuda võimatuks või oluliselt raskemaks. Isiku taotlusel annab selle hinnangu viivitamata haldusorgani nimel tegutsev füüsiline isik. Ohu korral rakendab haldusorgan viivitamata oma pädevuse piires vajalikke ja proportsionaalseid abinõusid, arvestades kolmandate isikute õigusi ja avalikku huvi. Abinõu rakendamise eelduseks ei ole vastutava isiku kindlakstegemine.</p>
              <p>(9) Haldusorgan teatab isikule viivitamata, milliseid abinõusid ta rakendas või miks ta neid ei rakendanud. Kui isikul tuleb endal tegutseda, arvestab haldusorgan abinõu valikul ja sellest teatamisel aega, mida isik selleks mõistlikult vajab. Haldusorgan selgitab isikule edasisi tegutsemisvõimalusi, õiguskaitsevahendeid ja nende kasutamise tähtaegu.</p>
              <p>(10) Kui haldusorganil on põhjendatud alus arvata, et agendikoodi kasutades on tehtud ekslik või loata toiming või ületatud antud loa piire, selgitab ta viivitamata oma algatusel välja, keda see võib puudutada. Selleks kontrollib ta ka teisi toiminguid, mida sama viga võis mõjutada. Niipea kui haldusorgan on sellise isiku kindlaks teinud, teatab ta isikule otse võimalikust veast ja selle tagajärgedest. Haldusorgan täidab käesoleva paragrahvi lõigetes 8 ja 9 sätestatud kohustused alates isiku kindlakstegemisest, ootamata tema pöördumist. Vea tuvastamisel alustab haldusorgan oma pädevuse piires viivitamata vea parandamist ja selle õigusvastaste tagajärgede kõrvaldamist.</p>
            </details>
          </section>
          <section id="redress-update" aria-labelledby="redress-update-heading">
            <span className={styles.eyebrow}><time dateTime="2026-12-30">30 December 2026</time> · Estonia</span>
            <h2 id="redress-update-heading">Who can put it right?</h2>
            <p>You ask an AI assistant to check for an earlier appointment. It cancels the one you had. By the time you call the office, someone else has taken your slot. The clerk can see your agent code on the cancellation. How would the clerk know you only asked about availability?</p>
            <p>That distinction now runs through several of the <a href="#opinions">five opinions before Estonia’s Constitutional Committee</a>. The Riigikogu completed the <a href={firstReadingVideo}>first reading</a> of bill 1092 SE on 16 December. As of 30 December, the <a href={bill}>parliamentary record</a> lists no date for the second reading and no adopted amendments. The bill has yet to become law.</p>
            <p>Parliamentary amendments are due by <time dateTime="2027-01-04T16:00:00+02:00">4 January 2027 at 16:00 Tallinn time</time>. The committee separately asked the <a href={consultation}>organizations it consulted</a> for comments by <time dateTime="2027-01-05">5 January</time>. The <a href="https://www.mkm.ee/ettevotlus-ja-innovatsioon/innovatsioon/ai-agendikood">ministry</a> has given no date for people to start using the code.</p>
            <p><strong>Our test for redress.</strong> Suppose tomorrow is the last day to appear in person. Can you reach someone at the office today who can check the permission, see what changed and find a lawful way to keep you from missing the deadline? If the office cannot restore your slot, what alternative can it offer without displacing the next person?</p>
            <p>Estonia already has procedures for <a href="https://www.riigiteataja.ee/akt/HMS">challenging administrative action</a> and, under specific conditions, <a href="https://www.riigiteataja.ee/akt/RVastS">removing unlawful consequences or claiming compensation</a>. Which remedy applies depends on what the authority did. The <a href={draft}>draft’s six paragraphs</a> leave open how the office should handle this report while there is still time to help.</p>
            <p lang="et"><strong>Kes saab vea õigel ajal parandada?</strong> Palusid agendil uurida, kas saaksid varem vastuvõtule. Agent tühistas su senise broneeringu ja keegi teine sai selle aja endale. Kui pead homme kohale minema, kes saab su juhtumi juba täna läbi vaadata ja lahenduse leida?</p>
          </section>
          <section id="opinions" aria-labelledby="opinions-heading">
            <h2 id="opinions-heading">Five public opinions</h2>
            <p>The <a href={opinions}>committee file</a> contains a consultation letter and five responses. These are the contributors’ proposals. The dates are those in the register.</p>
            <ul>
              <li><a href={vOpinion}>29 December · V OÜ</a> asks what happens if an agent sends VAT data to the tax authority before the taxpayer has reviewed it. Each party would keep evidence of its part, including the limits in force and the checks the service made. The person could verify that evidence independently. V OÜ also asks which ordinary software would need a code and how much time services would have to adapt.</li>
              <li><a href={jtOpinion}>23 December · J. T.</a> uses an agent that books a slot when asked only to check availability. Proposal 2 separates <a href="#receipts">attribution, authorization and outcome</a> and asks for a way to challenge the attribution and correct the booking itself. Other proposals address the agent’s own identity and possible future autonomy.</li>
              <li><a href="#payment-conditions">22 December · SAS Axokey</a> asks how a payment service can verify that the conditions for releasing money have been met.</li>
              <li><a href="#december-opinion">21 December · DigitalTrade4.EU</a> proposes a way to rebut attribution, inspect the checks and seek review. Its table 5 distinguishes correcting a record from resolving a dispute over an obligation.</li>
              <li><a href={asOpinion}>17 December · A. S. (public version)</a> proposes that people be able to limit or withdraw permission for specific kinds of action. Where a person’s expression of intent matters in a state service, the authority would check whether permission covered the action when the request arrived.</li>
            </ul>
          </section>
          <section id="jeju-delegation" aria-labelledby="jeju-delegation-heading">
            <h2 id="jeju-delegation-heading">Jeju: how do we know the person granted authority?</h2>
            <p><time dateTime="2026-12-23">23 December field-note update</time>. At the Human Rights Forum in Jeju on 10 December, moderator Shin Kang-hyeop restated a question from the audience: when an AI acts using someone’s personal identifiers or accounts and affects somebody else, how can we establish that the person actually authorized the action?</p>
            <p>Lawyer Choi Ho-ung began his response by describing the difficulty of applying existing legal frameworks to agents. He referred to an example in which a user gave an agent access to multiple accounts and the agent exceeded its delegated task. The recording ends during that example. The identity of the example and the rest of the answer are unverified.</p>
            <p>For a service accepting an agent’s request, an authenticated identity is only the first piece of evidence. A person might permit the agent to read an account or look for an available appointment without permitting it to make a booking. Can the service verify that specific permission, including its scope and whether it is still valid, without receiving access credentials? If something goes wrong, can the person and affected third parties challenge the action and establish what the service actually did?</p>
            <p>These are design questions raised by the exchange, not conclusions agreed by the forum or requirements enacted in Korea or Estonia. Source: two successive Q&amp;A clips recorded in the Question Library, 16:56–16:58 KST, reviewed from Korean transcripts and English translations on 23 December. The original audience question and the full response were not captured. The same forum considered <Link href="/research/algorithmic-work#jeju-field-note">citizens’ rights and participation in workplace AI</Link>.</p>
          </section>
          <section id="estonia" aria-labelledby="estonia-heading">
            <h2 id="estonia-heading">What Estonia proposes</h2>
            <p>Under <a href={draft}>proposed § 43¹¹ of the Public Information Act</a>, a persistent code would be linked to a natural person. An act made using that code would count as the linked person’s act. The software would still have to authenticate securely to bind the action to the code.</p>
            <p>The code would not give access to a service or require providers to accept it. Its use would be required for covered software-mediated acts in the state information system. The draft separates attribution from the authority to take the specific action.</p>
            <p><a href={bill}>Read the Riigikogu bill record and current status</a>.</p>
          </section>
          <section id="first-reading" aria-labelledby="first-reading-heading">
            <h2 id="first-reading-heading">A question for MPs</h2>
            <p>In the <a href="https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/54073131-630c-4bf0-95ec-970c53f0b27a/">23 November committee discussion</a>, Pipi-Liis Siemann asked how to establish who used an agent and who was responsible after misuse. Minister Liina Vahtras described controls to prevent or stop misuse. Her reply there did not identify a process for correcting an action already completed.</p>
            <p>Say you allow an assistant to check available appointments in a public service, but it books one. Under the proposal, the code can link that booking to you without showing you gave permission to book.</p>
            <p><strong>If an agent books an appointment when it was only authorized to check availability, what evidence must the public service provide to resolve the dispute, and who can correct the booking itself rather than only the attribution record?</strong></p>
            <p lang="et">Kui tehisaruagent broneerib aja, kuigi talle anti volitus üksnes vabade aegade kontrollimiseks, millised tõendid peab avaliku teenuse osutaja vaidluse lahendamiseks esitama ning kes saab parandada broneeringut ennast, mitte ainult toimingu omistamise kannet?</p>
            <p>A useful answer would identify what the service recorded about the permission and the action, whether the person can see that evidence, and where they can go if the records disagree. These are questions for lawmakers, not requirements in the draft.</p>
          </section>
          <section id="december-opinion" aria-labelledby="december-opinion-heading">
            <h2 id="december-opinion-heading">DigitalTrade4.EU’s proposals</h2>
            <p><time dateTime="2026-12-21">21 December 2026</time> · External opinion, not adopted text.</p>
            <p>DigitalTrade4.EU submitted <a href={opinion}>15 proposed changes to 1092 SE (PDF)</a>, registered as 1-1/15-1092/3. It supports the code in principle, while asking the legislature to define who issues it, how the link to a person and software is verified, and how errors can be challenged. The opinion makes several distinctions that matter for our appointment example.</p>
            <ul>
              <li><strong>Attribution.</strong> Rows 2 and 3 propose a rebuttable presumption after the party relying on attribution establishes the required checks. A valid link would not, by itself, establish consent, representation or a binding transaction.</li>
              <li><strong>Scope and disclosure.</strong> Rows 9 and 11 propose an additional permission check before high-risk or hard-to-reverse actions, and notification at the first contact when an agent acts independently for someone. A recipient must be able to check the scope of authority in significant cases.</li>
              <li><strong>Visibility and revocation.</strong> Rows 4, 12–14 propose separate management of the person’s code and individual agent links, with the option of multiple codes for distinct roles if needed. Row 10 proposes service-specific identifiers to limit cross-service linking.</li>
              <li><strong>Review.</strong> Row 5 proposes a check record linked to the action, access to the recorded evidence, and a route to challenge attribution in the state information system. The service would correct errors and explain its decision and the available appeal route.</li>
            </ul>
            <p>The opinion also favors RIA as an initial issuer only if impact assessment, funding and independent oversight support that model. It calls for an interoperability framework and tests before the code becomes mandatory in state-system actions. Neither an issuer decision nor a deployment is established by this submission.</p>
            <p>These proposals reinforce the distinction between attribution, authority and outcome. They do not create an unconditional right to undo an action. A person might correct the identity link or revoke the agent’s authority and still need the receiving service to restore a lost appointment. The research question is how the receiving service’s authoritative outcome and correction procedure are made visible, without treating an agent’s own statement as proof.</p>
            <p><a href="https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/f754ee20-be7c-4cd8-bf7b-2915c3b5ae56/">Riigikogu document register (21 December)</a> · <a href={opinion}>Full opinion, table 1 and sections 2.4 and 3.2</a>. Checked 22 December 2026.</p>
          </section>
          <section id="payment-conditions" aria-labelledby="payment-conditions-heading">
            <h2 id="payment-conditions-heading">Permission to pay is not proof that payment is due</h2>
            <p><time dateTime="2026-12-22">22 December 2026</time> · External opinion, not adopted text.</p>
            <p>French payments technology company SAS Axokey submitted <a href={axokeyOpinion}>five principles for the governance of autonomous transactions</a>, registered as 1-1/15-1092/4. It distinguishes the authority to initiate a payment from evidence that the commercial conditions for releasing it have been met.</p>
            <ul>
              <li>Check agreed conditions before completing a payment initiated by an agent.</li>
              <li>Keep evidence showing whether the conditions were satisfied.</li>
              <li>Withhold a conditional payment when its prerequisites are unmet or cannot be verified.</li>
              <li>Record permissions, checks and decisions so responsibility can be investigated, subject to data-protection requirements.</li>
              <li>Consider applicable intellectual-property rights when designing the technical infrastructure.</li>
            </ul>
            <p>The company cites its own patent portfolio in support of its submission. This is a stakeholder proposal, not an independent assessment of the technology or a recommendation to adopt a particular vendor.</p>
            <p><strong>A design test for delegated commerce.</strong> Imagine a person authorizes an agent to release payment only after an order is delivered. A valid mandate establishes the permitted action, but not that delivery occurred. The service must distinguish evidence of the prerequisite from the authorization and the eventual payment result. Who can attest to delivery, what happens when evidence is unavailable or disputed, and how can the person inspect or correct the decision?</p>
            <p>This complements the three-record model below: where authority is conditional, record the condition and the evidence relied on before execution, separately from the service outcome afterward. It is an illustrative design question, not a requirement established by 1092 SE.</p>
            <p><a href={axokeyRegister}>Riigikogu document register (22 December)</a> · <a href={axokeyOpinion}>Full Axokey opinion</a>. Checked 23 December 2026.</p>
          </section>
          <section id="world" aria-labelledby="world-heading">
            <h2 id="world-heading">Comparisons around the world</h2>
            <p>China’s proposal is a close technical comparison on identifiers. Singapore’s parliamentary proposal below adds a different idea: verifying what the agent is allowed to do. Other rules concern mandates, contracts, disclosure or error correction. None of the enacted rules reviewed here is equivalent to 1092 SE as introduced.</p>
            {comparisons.map((entry) => <div key={entry.name}>
              <span className={styles.eyebrow}>{entry.scope}</span>
              <h3>{entry.name}</h3>
              <p>{entry.copy} <a href={entry.href}>{entry.law}</a>.</p>
              {entry.related && <p>{entry.related.copy && <>{entry.related.copy} </>}<a href={entry.related.href}>{entry.related.label}</a>.</p>}
            </div>)}
          </section>
          <section id="authority-and-redress" aria-labelledby="authority-and-redress-heading">
            <h2 id="authority-and-redress-heading">Authority and redress</h2>
            <p>Three separate questions matter in a dispute: what could the service check before acting, what evidence can it show afterward, and who can correct the result? These examples are not all AI laws or rules for public services.</p>
            {authorityAndRedress.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.entries.map((entry) => (
                  <div key={entry.law}>
                    <p><strong>{entry.name}</strong> · {entry.scope}</p>
                    <p>{entry.copy} <a href={entry.href}>{entry.law}</a>.{entry.related && <> <a href={entry.related.href}>{entry.related.label}</a>.</>}</p>
                  </div>
                ))}
              </div>
            ))}
            <p>The <a href="https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2023%2F0210%28COD%29">proposed EU Payment Services Regulation</a> was still awaiting Parliament’s second reading when checked on 12 December 2026. That is separate from the existing PSD2 rules above.</p>
          </section>
          <section id="receipts" aria-labelledby="receipts-heading">
            <h2 id="receipts-heading">Three records to keep</h2>
            <p>For the appointment example, a resident might give the assistant permission to check available times, but not to book one. If the assistant later claims it moved the appointment, the resident and the office need to answer three different questions:</p>
            <div className={styles.tableWrap}>
              <table aria-label="Three records for accountable delegation">
                <thead><tr><th scope="col">Record</th><th scope="col">What to verify</th></tr></thead>
                <tbody>{layers.map(([name, question, detail]) => <tr key={name}><th scope="row">{name}</th><td><strong>{question}</strong> {detail}</td></tr>)}</tbody>
              </table>
            </div>
            <p>The appointment is a hypothetical test of how a public service might work. A useful receipt would let the resident see what the assistant was allowed to do and what the office actually did, without displaying a permanent identifier unnecessarily. If the two records disagree, the resident needs a named place to ask for a correction.</p>
            <p>Related research: <Link href="/research/algorithmic-work">Who controls work when algorithms manage workers?</Link>, <Link href="/research/delegating-a-reschedule">Delegating a reschedule</Link> and <Link href="/human-intent">Maintaining human intent</Link>.</p>
          </section>
        </article>
      </div>
      <footer className="site-footer shell"><span>© 2026 PROXY SOCIETY MTÜ</span><Link href="/research" style={{display:"inline-flex", alignItems:"center", minHeight:"44px"}}>Back to research</Link><a href="mailto:hello@proxysociety.org" style={{display:"inline-flex", alignItems:"center", minHeight:"44px"}}>hello@proxysociety.org</a></footer>
    </main>
  );
}
