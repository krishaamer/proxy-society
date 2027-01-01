import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import RescheduleReplay from "../../../components/RescheduleReplay";
import { pageAlternates } from "../../../localization/locales";
import styles from "./Reschedule.module.css";

const path = "/research/delegating-a-reschedule";
const description = "An observed field note on delegated scheduling: bounded authority, human correction, email verification, social representation and the limits of a confirmed outcome.";

export const metadata: Metadata = {
  title: "Delegating a reschedule",
  description,
  alternates: pageAlternates(path, "en"),
  openGraph: {
    title: "Delegating a reschedule | Proxy Society",
    description,
    url: pageAlternates(path, "en").canonical,
    siteName: "Proxy Society",
    type: "article",
    locale: "en_US",
    authors: ["Kris Haamer"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delegating a reschedule | Proxy Society",
    description,
  },
};

const sections = [
  {
    id: "mandate",
    label: "A bounded mandate",
    title: "A decision became a mandate",
    body: <>
      <p>My first question asked whether rescheduling was possible. It did not choose another appointment. The assistant could investigate the invitation, correspondence, and available booking routes before taking an action that changed the commitment.</p>
      <p>After the options were checked, I selected a replacement time. A short instruction now carried a specific mandate: move this conversation with this person to the chosen day and time, and explain what happened to the earlier arrangement.</p>
      <p>That instruction did not grant general authority over my calendar or professional representation. It did not authorize different meeting lengths, unrelated invitations, or promises about future work. The task had a purpose, a recipient, and a limited set of acceptable outcomes.</p>
      <p>Proxy Society calls this a need for bounded authority. A proxy has to infer enough from context to be useful while keeping the scope of the delegation legible. The question is how to make that scope reliable without asking the person to approve every mechanical step. <Link href="/#principles">Working principles</Link></p>
    </>,
  },
  {
    id: "correction",
    label: "A human correction",
    title: "A correction changed the route",
    body: <>
      <p>The assistant first recommended replying directly to the other person. I reminded it that I had used a booking platform showing available times.</p>
      <p>The links were already present in the correspondence the assistant had retrieved. Its initial answer had failed to use relevant evidence. My intervention was therefore repair work, rather than a new scheduling preference.</p>
      <p>Inspecting the links changed the available action. One page said a meeting had already been scheduled and offered no further times. Another provided a working booking calendar. The assistant checked its timezone and the selected slot against my calendar.</p>
      <p>This correction matters to the evaluation. A successful ending can conceal work the person did to obtain it. If an agent depends on the user noticing a missed route, that intervention belongs in the account of delegation. It cannot disappear into a claim that the system handled everything autonomously.</p>
    </>,
  },
  {
    id: "verification",
    label: "Four different questions",
    title: "Four questions at the verification boundary",
    body: <>
      <p>The replacement form required an email-verification code. The assistant requested the code, but its email connection masked the value. It prepared the booking details and handed the browser step back to me.</p>
      <p>Several questions had become entangled:</p>
      <div className={styles.tableWrap}><table aria-label="Four questions at the verification boundary"><thead><tr><th scope="col">Question</th><th scope="col">What it concerned here</th></tr></thead><tbody><tr><th scope="row">Intention</th><td>The change I wanted in the appointment</td></tr><tr><th scope="row">Authorization</th><td>The actions the assistant was allowed to take for that change</td></tr><tr><th scope="row">Authentication</th><td>The service&#x27;s requirement for evidence of control over the booking email address</td></tr><tr><th scope="row">Capability</th><td>What the assistant&#x27;s available tools could actually perform</td></tr></tbody></table></div>
      <p>I had authorized the chosen time before the code was requested. The code addressed account control. Its existence did not establish that I had reviewed every detail, and entering it would not expand the assistant&#x27;s mandate.</p>
      <p>The handoff was also technically enforced. The trace does not show that the assistant independently selected the ideal ethical boundary. It encountered a step its tools could not complete. Whether that interruption was the best way to preserve human agency remains a design question.</p>
      <p>A future system might recognize a limited, revocable mandate to move one appointment within specified dates and hours. That could reduce mechanical intervention while retaining control. This is a hypothesis prompted by the case, not a capability demonstrated by it.</p>
    </>,
  },
  {
    id: "handoff",
    label: "The way back",
    title: "Handoff needs a way back",
    body: <>
      <p>Before returning control, the assistant had selected the time and prepared the name, email, and explanatory note. The context remained available in the booking form. I did not have to reconstruct the task from its beginning.</p>
      <p>After I reported completion, the assistant inspected the resulting page and calendar. It checked what existed before proceeding with the remaining responses.</p>
      <p>The trace does not record exactly which interface controls I used during the handoff. It does establish that a confirmed replacement was visible afterward. The outcome belongs to a workflow involving both human and agent action.</p>
      <p>This suggests two standards for handoff. The person needs enough context and control to understand the step they are taking. The proxy also needs to resume responsibility for the remaining authorized work. Merely stopping at a difficult point can leave the human holding an unfinished task.</p>
      <p>Continuity made this handoff useful. Its cost still needs examination: switching attention, finding an email, understanding the prepared action, and returning to the conversation are all work. <Link href="/human-intent">Maintaining human intent</Link></p>
    </>,
  },
  {
    id: "representation",
    label: "Speaking for someone",
    title: "The proxy also used my social voice",
    body: <>
      <p>The booking included a brief first-person apology and an explanation that the new appointment replaced the old one. The assistant chose that wording within the scheduling purpose I had authorized. I did not approve it sentence by sentence.</p>
      <p>No illness, emergency, or other excuse was invented. Even so, a polite apology is a social stance. Scheduling carries expectations about consideration, reliability, and the other person&#x27;s time. Administrative delegation can cross into relationship meaning before the task looks especially consequential.</p>
      <p>The booking note did not explicitly disclose AI involvement. That does not establish what the recipient already knew or inferred, or whether disclosure would have affected their response. It leaves a question for the research: what must a recipient understand about authorship, authorization, and responsibility in routine delegated communication?</p>
      <p>The <Link href="/projects/haam-jobs">HAAM Jobs case</Link> already treats professional representation as a problem of preserving the person behind the application. This smaller interaction tests the same concern in the language surrounding an appointment.</p>
    </>,
  },
  {
    id: "outcomes",
    label: "The outcome ledger",
    title: "A new booking is only part of the change",
    body: <>
      <p>The working route created a separate replacement appointment. The original invitation remained in place while verification was incomplete. Once the replacement was confirmed, the assistant accepted it and declined the original, submitting a note about the change.</p>
      <p>That order preserved the existing arrangement until another one existed. It also exposed the limits of the available operations. Booking, verifying, accepting, and declining were separate steps. Failure between them could have left an unresolved state.</p>
      <div className={styles.tableWrap}><table aria-label="A new booking is only part of the change"><thead><tr><th scope="col">Outcome</th><th scope="col">Evidence at the end of the interaction</th></tr></thead><tbody><tr><th scope="row">Replacement appointment</th><td>Confirmed by the booking service and visible in the calendar</td></tr><tr><th scope="row">Chosen date, time, and timezone</th><td>Checked against the selected slot</td></tr><tr><th scope="row">My response to the replacement</th><td>Accepted</td></tr><tr><th scope="row">My response to the original</th><td>Declined</td></tr><tr><th scope="row">Explanation of the replacement</th><td>Verified in the booking; submitted with the calendar response; notification requested</td></tr><tr><th scope="row">Removal from the organizer&#x27;s calendar</th><td>Not verified</td></tr><tr><th scope="row">Recipient&#x27;s personal acknowledgment</th><td>Not verified</td></tr></tbody></table></div>
      <p>An attendee&#x27;s decline is different from an organizer cancelling an event. A service-confirmed appointment is also different from evidence that the other person personally read and approved a change. These distinctions should survive the final report to the user.</p>
    </>,
  },
  {
    id: "limits",
    label: "Evidence and limits",
    title: "What this case can support",
    body: <>
      <p>The observations support a limited success claim: a chosen replacement was confirmed, the calendar responses were reconciled, and the assistant continued after a human handoff. They also show a missed use of available evidence, a user correction, technical interruption, and representation without explicit external AI disclosure.</p>
      <p>There was no controlled comparison with self-service booking or a human assistant. Active human time, recipient effort, and perceived control were not measured. The case therefore establishes neither a speed advantage nor an optimal balance of autonomy and oversight.</p>
      <p>It does identify useful comparisons for further work:</p>
      <ul><li>Can a specific mandate reduce unnecessary interruptions without producing unauthorized commitments?</li><li>How reliably does a user correction change the proxy&#x27;s investigation and action?</li><li>How much context and active human work does a handoff require?</li><li>Does evaluation check the original obligation as well as the new booking?</li><li>What disclosure helps recipients understand who authorized the action and who remains responsible?</li></ul>
      <p>These questions treat completion, correction, attention, and representation as parts of the same interaction.</p>
    </>,
  },
  {
    id: "architecture",
    label: "The spatial question",
    title: "From a booking page to a shared place",
    body: <>
      <p>The sequence has a possible architectural counterpart. An agent reserving a library room or communicating an access need also encounters boundaries where purpose and authority must be understood, and where control may return to a person.</p>
      <p>The <Link href="/architecture">Architecture of Delegated Presence</Link> proposal asks how those boundaries become spatially legible. This digital case offers an interaction to study; it does not validate a particular reception layout, entrance, or transfer space. An architectural claim would require a comparison showing that a spatial decision changed the outcome.</p>
      <p>The proposition carried forward is practical: a proxy should remain responsible for the intended change across systems, including correction, verification, and the earlier commitment. Its authority must stay limited, and returning control to the person must not quietly abandon the work.</p>
    </>,
  },
  {
    id: "provenance",
    label: "About this account",
    title: "About this account",
    body: <>
      <p>This field note was developed by Kris Haamer with AI assistance from one observed interaction. The principal is also the researcher, and the assistant helped produce the interpretation of its own actions. There is no independent participant study or recipient interview. Observations, interpretations, and proposed comparisons are distinguished throughout.</p>
      <p>Related work: <Link href="/#principles">Agent etiquette</Link>, <Link href="/projects/haam-jobs">HAAM Jobs</Link>, <Link href="/human-intent">Maintaining Human Intent</Link>, and <Link href="/architecture">Architecture of Delegated Presence</Link>.</p>
    </>,
  }
];

export default function DelegatingAReschedule() {
  return (
    <main id="main-content" className={styles.page}>
      <div className="ambient-grid" aria-hidden="true" />
      <SiteHeader locale="en" active="research" currentPath={path} />

      <header className={`${styles.hero} shell`}>
        <div className={styles.topline}>
          <Link href="/research">← Research</Link>
          <span>Field note / Delegated action</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <h1><span>Delegating </span><em>a reschedule</em></h1>
            <p className={styles.subtitle}>Authority, verification, and the way back to the human</p>
          </div>
          <aside className={styles.caseCard} aria-label="Case at a glance">
            <span className={styles.eyebrow}>One appointment. Several commitments.</span>
            <p>A small administrative task makes the responsibilities of acting for someone else visible.</p>
            <dl>
              <div><dt>Replacement booking</dt><dd>Confirmed</dd></div>
              <div><dt>Original invitation</dt><dd>Attendee declined</dd></div>
              <div><dt>Human involvement</dt><dd>Choice, correction, verification</dd></div>
            </dl>
            <span className={styles.caseLimit}>One observed interaction. No controlled comparison.</span>
          </aside>
        </div>
        <div className={styles.byline}>
          <span>By Kris Haamer · Developed with AI assistance</span>
          <span><time dateTime="2026-11-25">25 November 2026</time> · English · 9 min read</span>
        </div>
      </header>

      <div className={`${styles.intro} shell`}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>The case</span>
          <a href="#interaction">Explore the handoff <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.introCopy}>
          <p>Moving an appointment sounds like a small administrative task. In practice, it asks an AI proxy to change a commitment between people, act across several services, and speak in somebody else&#x27;s name. The useful evidence appears where those responsibilities stop fitting into a single button.</p>
      <p>I asked an AI assistant whether I could move a professional conversation. We found another slot, prepared a replacement booking, encountered an email-verification requirement, and completed the change with a human handoff. The assistant then accepted the new calendar invitation and declined the original.</p>
      <p>The task succeeded in those observable terms. It also required me to correct the assistant&#x27;s initial approach. This account preserves both parts. The other person and organization are unnamed; private messages, appointment identifiers, and access links are excluded.</p>
        </div>
      </div>

      <section id="interaction" className={`${styles.replaySection} shell`} aria-labelledby="interaction-title">
        <div className={styles.sectionHead}>
          <div><span className={styles.eyebrow}>Follow the responsibility</span><h2 id="interaction-title">A handoff is a round trip.</h2></div>
          <p>Explore how the task moved between the person, the assistant and the booking service.</p>
        </div>
        <RescheduleReplay />
      </section>

      <div className={`${styles.articleLayout} shell`}>
        <aside className={styles.contents}>
          <nav aria-label="In this field note">
            <span className={styles.eyebrow}>In this field note</span>
            <ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}</ol>
          </nav>
          <p>Observed actions, interpretation and proposed research are kept distinct.</p>
        </aside>
        <article className={styles.prose} aria-label="Field note account and interpretation">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <span className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")} / {index === sections.length - 1 ? "PROVENANCE" : "FIELD ACCOUNT"}</span>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>

      <section className={`${styles.related} shell`} aria-labelledby="continue-title">
        <span className={styles.eyebrow}>Continue the inquiry</span>
        <h2 id="continue-title">The task ends. The questions continue.</h2>
        <nav aria-label="Related research">
          <Link href="/human-intent"><span>Research proposition</span><strong>Maintaining human intent</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/projects/haam-jobs"><span>Field project</span><strong>HAAM Jobs</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/architecture"><span>Architectural research</span><strong>Delegated presence</strong><b aria-hidden="true">↗</b></Link>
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
