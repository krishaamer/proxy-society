import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import { pageAlternates } from "../../../localization/locales";
import styles from "../delegating-a-reschedule/Reschedule.module.css";

const path = "/research/a-conversation-i-didnt-know-i-was-having";
const title = "A Conversation I Didn't Know I Was Having";
const description = "An observed academic exchange, delayed human awareness, and the possibility of asynchronous delegated presence.";

export const metadata: Metadata = {
  title,
  description,
  alternates: pageAlternates(path, "en"),
  openGraph: {
    title: title + " | Proxy Society",
    description,
    url: pageAlternates(path, "en").canonical,
    siteName: "Proxy Society",
    type: "article",
    locale: "en_US",
    authors: ["Kris Haamer"],
    publishedTime: "2026-12-07",
  },
  twitter: { card: "summary", title, description },
};

const sections = [
  { id: "human", title: "Where is the human?", body: <>
      <p>{"When I looked at the presentation he had sent, I noticed something curious. The title slide credited three researchers, while the PDF's author metadata said OpenAI."}</p>
      <p>{"I don't know whether he used AI to write his email. The metadata doesn't establish how the presentation was made, either. What interests me is the possibility that its expression was partly automated while the research questions, professional experience and intellectual interests behind it came from people."}</p>
      <p>{"Something similar applies to my own message. Its subject was relevant to work I had already been doing. I recognized my interests in the correspondence, even though I hadn't been aware of sending it."}</p>
      <p>{"Perhaps the human contribution is not always located in the moment a sentence is written. It might be in the years someone spent doing the work, the questions they chose to pursue, the instructions they gave an agent, or the judgment they exercise when deciding what to do next."}</p>
      <p>{"The words may be generated. The interest can still be real."}</p>
    </> },
  { id: "presence", title: "Asynchronous presence", body: <>
      <p>{"Email has always allowed people to communicate without being present at the same time. With AI proxies, something else becomes possible: a person may not be actively present even when a message is being sent in their own name."}</p>
      <p>{"There is a difference between communicating asynchronously and participating through a proxy. In the former, I write a message and someone reads it later. In the latter, an agent might formulate or initiate the exchange using intentions I expressed earlier. I might only encounter the conversation once it is already underway."}</p>
      <p>{"I think of this possibility as "}<strong>{"asynchronous delegated presence"}</strong>{". Parts of a person's interests, knowledge and intentions can be active in a social setting while their attention is elsewhere."}</p>
      <p>{"The distinction is important. Being unaware of a particular action is not necessarily the same as never having authorized it. In this case, I have not recovered the original delegation or sending record. I cannot say exactly how much autonomy was involved."}</p>
      <p>{"Nor is faithful representation automatic. An agent can misread what matters to me, express an interest I no longer hold, or promise something I never agreed to. The fact that I recognize myself in a message does not settle whether it was appropriate to send it."}</p>
    </> },
  { id: "handoff", title: "When should I show up?", body: <>
      <p>{"The researcher has now asked to see my work and offered to meet. There is a small but meaningful change here: what began as an introduction has become an opportunity for a relationship."}</p>
      <p>{"A useful AI proxy should help me see that transition. It should tell me why the connection was made, what was said on my behalf, what the other person has offered or asked for, and what remains for me to decide. It should make it easy to take over, correct the record or choose not to continue."}</p>
      <p>{"And it should respect the other person's attention. The ease with which an agent can make introductions does not make every introduction welcome. A reply does not establish that the recipient understood or accepted the degree of automation involved."}</p>
      <p>{"This is where Proxy Society's question becomes particularly interesting: "}<Link href="/#principles">{"AI acts for us now. What is polite?"}</Link></p>
      <p>{"The goal is not to automate friendship or intellectual curiosity. It is to understand which parts of an encounter can be delegated without losing the things that make it meaningful: attention, choice, mutual recognition and responsibility."}</p>
      <p>{"There is still an open empirical question about whether people experience such relationships as their own, and whether they experience them differently when they know how the exchange began."}</p>
      <p>{"In this case, the possibility of a human connection has emerged. What happens to that connection is still up to us."}</p>
    </> },
  { id: "postscript", title: "Postscript: polish or publish?", body: <>
      <p>{"When I asked the assistant to publish this very note, it understood my request as “polish this” and revised the essay instead. I had to correct it. It is quite a good joke about the subject of the essay itself. The intention, the interpreted instruction and the actual action were three different things."}</p>
    </> },
  { id: "provenance", title: "About this field note", body: <>
      <p>{"An anonymized first-person reflection on one observed email exchange. The original sending mandate, execution mechanism and counterpart's use of AI remain unverified. The presentation metadata is suggestive, not proof of authorship. A meeting or subsequent collaboration had not been established at the time of observation. Private correspondence, attachments and identifying details are withheld. Related field note: "}<Link href="/research/delegating-a-reschedule">{"Delegating a reschedule"}</Link>{".\n"}</p>
    </> },
];

export default function DelegatedCorrespondence() {
  return (
    <main id="main-content" className={styles.page}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader locale="en" active="research" currentPath={path} />
      <header className={`${styles.hero} shell`}>
        <div className={styles.topline}>
          <Link href="/research">← Research</Link>
          <span>Field note / Delegated correspondence</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <h1 style={{fontSize:"clamp(2.6rem, 6.1vw, 6.3rem)", overflowWrap:"anywhere"}}><span>A conversation</span><em>{"I didn't know I was having"}</em></h1>
            <p className={styles.subtitle}>Human knowledge, machine expression, and the moment to show up.</p>
          </div>
          <aside className={styles.caseCard} aria-label="Case at a glance">
            <span className={styles.eyebrow}>One observed exchange</span>
            <p>A research introduction became an opportunity for human contact before its sender was aware of the message.</p>
            <dl>
              <div><dt>Messages</dt><dd>Two observed</dd></div>
              <div><dt>Reply interval</dt><dd>About 90 minutes</dd></div>
              <div><dt>Counterpart AI use</dt><dd>Unverified</dd></div>
              <div><dt>Meeting</dt><dd>Proposed, not established</dd></div>
            </dl>
            <span className={styles.caseLimit}>Anonymized first-person account. No controlled comparison.</span>
          </aside>
        </div>
        <div className={styles.byline}>
          <span>By Kris Haamer · Developed with AI assistance</span>
          <span><time dateTime="2026-12-07">7 December 2026</time> · English</span>
        </div>
      </header>
      <div className={`${styles.intro} shell`}>
        <div className={styles.introLabel}><span className={styles.eyebrow}>The case</span><a href="#human">Continue reading <span aria-hidden="true">↓</span></a></div>
        <div className={styles.introCopy}>
          <p>{"This morning I discovered that I was having a rather interesting conversation with another researcher. I hadn't even been aware that I had sent the first message."}</p>
          <p>{"I had missed an academic conference where one of my papers had been accepted. An email from my account had reached another researcher, identified an overlap between his work and mine, and suggested that we talk."}</p>
          <p>{"About an hour and a half later, he replied. He told me a little about his life, explained how practical frustrations had led to his current research, sent me his presentation and a mind map, and asked to read my paper. He was happy to arrange a meeting."}</p>
          <p>{"There is something very funny about the possibility of eventually meeting someone and saying, \"Nice to finally meet you. Apparently we've been having a rather interesting conversation.\""}</p>
          <p>{"But what makes the encounter interesting is not that machines might be talking to each other. It is that there are still two very real people somewhere in that conversation."}</p>
        </div>
      </div>
      <div className={`${styles.articleLayout} shell`}>
        <aside className={styles.contents}>
          <nav aria-label="In this field note">
            <span className={styles.eyebrow}>In this field note</span>
            <ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
          </nav>
          <p>Observed actions, interpretation and proposed research are kept distinct.</p>
        </aside>
        <article className={styles.prose} aria-label="Field note account and interpretation">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <span className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")} / {section.id === "provenance" ? "PROVENANCE" : "FIELD ACCOUNT"}</span>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
      <section className={`${styles.related} shell`} aria-labelledby="continue-title">
        <span className={styles.eyebrow}>Continue the inquiry</span>
        <h2 id="continue-title">What does it mean to be present?</h2>
        <nav aria-label="Related research">
          <Link href="/research/delegating-a-reschedule"><span>Observed field note</span><strong>Delegating a reschedule</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/human-intent"><span>Research proposition</span><strong>Maintaining human intent</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/#principles"><span>Working principles</span><strong>Agent etiquette</strong><b aria-hidden="true">↗</b></Link>
        </nav>
      </section>
      <footer className="site-footer shell">
        <span>© 2026 PROXY SOCIETY MTÜ</span>
        <span>RESEARCH &amp; DESIGN / ESTONIA</span>
        <a href="mailto:hello@proxysociety.org">hello@proxysociety.org</a>
      </footer>
    </main>
  );
}
