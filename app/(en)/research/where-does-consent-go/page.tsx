import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import styles from "../delegating-a-reschedule/Reschedule.module.css";

const path = "/research/where-does-consent-go";
const title = "When the interface disappears, where does consent go?";
export const metadata = {
  title,
  description: "What a calendar invitation reveals about authority, evidence and correction when an assistant acts for someone.",
  alternates: { canonical: "https://www.proxysociety.org/research/where-does-consent-go" },
};

export default function Consent() {
  return (
    <main id="main-content" className={styles.page}>
      <SiteHeader locale="en" active="research" currentPath={path} />
      <header className={`${styles.hero} shell`}>
        <div className={styles.topline}><Link href="/research">← Research</Link><span>03 / 03 · 16 December 2026</span></div>
        <div className={styles.heroGrid}>
          <div>
            <h1 style={{fontSize:"clamp(2.5rem, 5.7vw, 6rem)", overflowWrap:"anywhere"}}>When the interface disappears, <em>where does consent go?</em></h1>
          </div>
          <aside className={styles.caseCard} aria-label="Fictional invitation">
            <span className={styles.eyebrow}>Alex’s calendar · Tuesday, 10:00</span>
            <h2>Invitation received</h2>
            <p>The person whose name appears on the invitation was still waiting to review a draft.</p>
          </aside>
        </div>
      </header>
      <div className={`${styles.articleLayout} shell`}>
        <nav className={styles.contents} aria-label="On this page">
          <a href="#recipient">The recipient</a>
          <a href="#mandate">The mandate</a>
          <a href="#correction">The correction</a>
          <a href="#series">The experiment</a>
        </nav>
        <article className={styles.prose}>
          <section id="recipient">
            <h2>Start with the other calendar</h2>
            <p>Alex sees a familiar name, moves a call and books a room. Ten minutes later the invitation vanishes. The sender says the assistant acted too soon. Who owes Alex an explanation?</p>
            <p>In this fictional case, the sender asked an assistant to “take care of Tuesday’s meeting with Alex” while intending to review a draft. The assistant found two free calendars and sent the invitation. It correctly established availability. It guessed at authority.</p>
            <p>OpenAI’s <a href="https://openai.com/index/chatgpt-for-your-most-ambitious-work/">14 December update</a> brings conversation and delegated work into one thread. That change prompted this thought experiment. The invitation is a hypothetical design failure, independent of how any particular product handles calendar permissions.</p>
          </section>
          <section id="mandate">
            <h2>What did the sender authorize?</h2>
            <p>Our <Link href="/research/agent-code">research on Estonia’s proposed agent code</Link> asks how to trace an action to an agent and the person it represents. Imagine that identification works perfectly here. We would still need to establish whether this agent could commit this person to this meeting.</p>
            <p>Compare two instructions. “Prepare Tuesday’s invite for my review” expires at the draft. “Send Alex our regular Tuesday invite whenever both calendars are free this month” allows repeated action within a named relationship and a time limit. Adding a guest or moving the series into January calls for a new decision.</p>
            <p>Requiring a click for every meeting would erase much of the value of the second instruction. Treating calendar access as a standing invitation to send would violate the first. The interface should show which instruction applies and let the sender withdraw it.</p>
          </section>
          <section id="correction">
            <h2>Give each person a different receipt</h2>
            <p><strong>For the sender</strong>, keep the approved scope, the recipient, the time, the action taken and the delivery result together. If the record contains no authorization to send, say so. A delivery confirmation cannot fill the gap.</p>
            <p><strong>For Alex</strong>, identify who is responsible, whether the meeting is confirmed and where to challenge a mistake. Keep the sender’s private conversation and the rest of the calendar out of that receipt.</p>
            <p>Now test recovery. Revoke the standing instruction. Check that the next invite stays unsent. Correct the existing invite separately and verify that Alex receives the correction. A room booking may still need someone to release it.</p>
            <p>Here, consent means permission to act in this scenario. These are design proposals. They make no claim about the legal validity of a particular authorization.</p>
          </section>
          <section id="series">
            <h2>Try the same decision</h2>
            <p><a href="https://design.haam.co/disappearing-interface">01 / HAAM Design · Compare three interfaces</a></p>
            <p><a href="https://www.rawdrafts.xyz/blog/the-disappearing-interface">02 / RawDrafts · The more AI can do, the less interface it seems to need</a></p>
            <p>Continue with <Link href="/research/delegating-a-reschedule">Delegating a reschedule</Link>.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
