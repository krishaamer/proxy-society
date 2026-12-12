import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import styles from "../delegating-a-reschedule/Reschedule.module.css";

const path = "/research/agent-code";
const title = "Who did the agent act for?";
const description = "Estonia’s proposed agendikood and what laws around the world say about attribution, authorization and correction.";
const url = "https://www.proxysociety.org" + path;
const bill = "https://www.riigikogu.ee/tegevus/eelnoud/3257efe0-f7c9-42c1-bf63-bb9b4c5188ec/avaliku-teabe-seaduse-taiendamise-seadus-agendikood/";
const schedule = "https://www.riigikogu.ee/pressiteated/riigikogu-eelinfo-14-20-detsembrini-2/";
const draft = "https://adr-docs.karlerss.com/4ergekqRJJnkjOOAiuNOPWGqQmG1AESB/Eeln%C3%B5u.pdf";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { en: url, "x-default": url } },
  openGraph: { title: title + " | Proxy Society", description, url, type: "article", publishedTime: "2026-12-10", modifiedTime: "2026-12-12" },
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
    "copy": "For contracting parties, Article 7 looks first to their agreed attribution procedure. The fallback looks to the person using the automated system for that purpose. Article 8 provides an optional rule for unexpected actions, distinct from attribution itself."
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
            <p className={styles.subtitle}>Estonia’s proposed <i lang="et">agendikood</i> and the rules for acting on someone’s behalf.</p>
          </div>
          <aside className={styles.caseCard} aria-label="Estonia’s bill at a glance">
            <span className={styles.eyebrow}>Estonia / 1092 SE</span>
            <p>The proposal would link a software-mediated action to a person. It explicitly says the code does not prove authorization.</p>
            <dl><div><dt>Status</dt><dd>First reading listed for 16 December; not enacted</dd></div><div><dt>Checked</dt><dd><time dateTime="2026-12-12">12 December 2026</time></dd></div></dl>
          </aside>
        </div>
        <div className={styles.byline}><span>Proxy Society research · Developed with AI assistance</span><span>English</span></div>
      </header>
      <div className={`${styles.intro} shell`}>
        <div className={styles.introLabel}><span className={styles.eyebrow}>The question</span><a href="#estonia">Continue reading <span aria-hidden="true">↓</span></a></div>
        <div className={styles.introCopy}><p>{"If an AI assistant changes a government appointment in your name, how do you tell whether you authorized the change and whether the office actually made it? Estonia’s proposed agent code answers a narrower question: whose action would it count as?"}</p></div>
      </div>
      <div className={`${styles.articleLayout} shell`}>
        <nav className={styles.contents} aria-label="On this page">
          <span className={styles.eyebrow}>On this page</span>
          <ol><li><a href="#estonia">What Estonia proposes</a></li><li><a href="#first-reading">A question for MPs</a></li><li><a href="#world">Comparisons around the world</a></li><li><a href="#receipts">Three records to keep</a></li></ol>
        </nav>
        <article className={styles.prose}>
          <section id="estonia" aria-labelledby="estonia-heading">
            <h2 id="estonia-heading">What Estonia proposes</h2>
            <p>Under <a href={draft}>proposed § 43¹¹ of the Public Information Act</a>, a persistent code would be linked to a natural person. An act made using that code would count as the linked person’s act. The software would still have to authenticate securely to bind the action to the code.</p>
            <p>The code would not give access to a service or require providers to accept it. Its use would be required for covered software-mediated acts in the state information system. The draft separates attribution from the authority to take the specific action.</p>
            <p><a href={bill}>Read the Riigikogu bill record and current status</a>.</p>
          </section>
          <section id="first-reading" aria-labelledby="first-reading-heading">
            <h2 id="first-reading-heading">A question for MPs</h2>
            <p>The Riigikogu’s <a href={schedule}>11 December advance schedule</a> lists 1092 SE for first reading on <time dateTime="2026-12-16">16 December 2026</time>. The sitting starts at 14:00 Tallinn time; that is not a time slot for this bill. The weekly agenda is due for approval on 14 December. The first reading has not taken place.</p>
            <p>Say you allow an assistant to check available appointments in a public service, but it books one. Under the proposal, the code can link that booking to you without showing you gave permission to book.</p>
            <p><strong>If an agent exceeds its authorization and the action is attributed to the person under 1092 SE, what evidence must the public service provide so the person can challenge it, and who is responsible for correcting the record?</strong></p>
            <p lang="et">Kui tehisaruagent ületab talle antud volitust ja 1092 SE järgi loetakse toiming inimese tehtuks, millised tõendid peab avaliku teenuse osutaja inimesele vaidlustamiseks andma ja kes vastutab kande parandamise eest?</p>
            <p>A useful answer would identify what the service recorded about the permission and the action, whether the person can see that evidence, and where they can go if the records disagree. These are questions for lawmakers, not requirements in the draft.</p>
          </section>
          <section id="world" aria-labelledby="world-heading">
            <h2 id="world-heading">Comparisons around the world</h2>
            <p>China’s proposal is the closest match on identifiers in this comparison. Other rules address a different part of the problem: checking mandates, deciding when automated contracts count, disclosing AI use or correcting errors. These examples have different scopes and legal status.</p>
            {comparisons.map((entry) => <div key={entry.name}>
              <span className={styles.eyebrow}>{entry.scope}</span>
              <h3>{entry.name}</h3>
              <p>{entry.copy} <a href={entry.href}>{entry.law}</a>.</p>
              {entry.related && <p>{entry.related.copy && <>{entry.related.copy} </>}<a href={entry.related.href}>{entry.related.label}</a>.</p>}
            </div>)}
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
            <p>The appointment is a hypothetical test, not an Estonian deployment. A useful receipt would let the resident see what the assistant was allowed to do and what the office actually did, without displaying a permanent identifier unnecessarily. If the two records disagree, the resident needs a named place to ask for a correction.</p>
            <p>Related research: <Link href="/research/delegating-a-reschedule">Delegating a reschedule</Link> and <Link href="/human-intent">Maintaining human intent</Link>.</p>
          </section>
        </article>
      </div>
      <footer className="site-footer shell"><span>© 2026 PROXY SOCIETY MTÜ</span><Link href="/research" style={{display:"inline-flex", alignItems:"center", minHeight:"44px"}}>Back to research</Link><a href="mailto:hello@proxysociety.org" style={{display:"inline-flex", alignItems:"center", minHeight:"44px"}}>hello@proxysociety.org</a></footer>
    </main>
  );
}
