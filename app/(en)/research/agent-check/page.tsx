import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import styles from "./study.module.css";

const path = "/research/agent-check";
const title = "Would you pay an AI to protect you from another AI?";
export const metadata = {
  title,
  description: "Try a one-minute shopping simulation and read a study proposal on what buyers would pay to keep their spending limit private.",
  alternates: { canonical: "https://www.proxysociety.org" + path },
};

export default function AgentCheck() {
  return (
    <main id="main-content" className={styles.page}>
      <SiteHeader locale="en" active="research" currentPath={path} />
      <header className={styles.intro}>
        <Link href="/research">← Research</Link>
        <h1>{title}</h1>
        <p>One room. Two agents. A private spending limit. Try the choice before reading the study design.</p>
        <a href="#paper">Skip to the working paper ↓</a>
      </header>
      <a className={styles.study} href="/agent-check.html">Try the one-minute experiment ↗</a>
      <article id="paper" className={styles.paper}>
        <p>Working paper 01 · Proxy Society · 17 December 2026<br />Research design by Kris Haamer with AI drafting assistance. Independent English draft for review. No participant data, preregistration or findings. The website edition derives from this revision.</p>
        <h2>Abstract</h2>
        <p>A traveller authorizes a shopping assistant to book a room for up to €100. A room is available for €70. The seller’s agent asks about the traveller’s budget. Who decides whether the assistant can answer? We propose a distinction between the authority to spend and the authority to disclose. We then ask whether people will pay for an independent check on disclosure when they could review the message themselves. A randomized vignette varies implementation (fixed rule or AI) and fee (€1 or €5). The principal estimand is the difference in stated acceptance between two descriptions of otherwise equivalent protection. A follow-up design introduces real stakes and a free automatic alternative. The central policy question is which safeguards should be included by default.</p>
        <h2>A ceiling has two audiences</h2>
        <p>I give my assistant a number so it knows when to stop. If it passes that number to the seller, my instruction has changed jobs. What began as a boundary on my side of the transaction has become information on the other side.</p>
        <p>The €30 difference between the room rate and my ceiling is easy to picture. It is also easy to misread. The room might have a fixed price. The seller might be unable to use the information. Even a seller who learns my ceiling may lose my business by raising the price. A model of the value of protection has to leave room for all three possibilities.</p>
        <p><a href="https://arxiv.org/abs/2604.26220">When Agents Shop for You</a> demonstrates a narrower problem. A simulated seller can infer willingness to pay from dialogue generated on a buyer’s behalf. A guard that catches explicit numbers could still allow urgency, preferences or an inflexible itinerary to signal bargaining room. The experiment below deliberately limits the task to explicit disclosure. It cannot certify protection against inference.</p>
        <h2>What exactly is for sale?</h2>
        <p>Consider three permissions. The buyer’s agent may read a private limit. It may commit funds within that limit. It may disclose the limit to a counterparty. None logically implies the others. A useful interface should allow the traveller to grant the first two while withholding the third.</p>
        <p>A second agent could inspect a proposed message locally and pause it before transmission. It should have no authority to buy, negotiate or contact the seller. It must show what it paused and let the traveller edit, cancel or approve. If both tools share incentives, infrastructure or logs, a separate icon alone establishes very little independence.</p>
        <p>The value of an extra check relative to self-review can be expressed as expected loss avoided plus the value of attention saved, less delay, mistaken interruptions and the cost of exposing information to another party. A person might accept a €1 check entirely to save time. Another might refuse a €1 fee because they believe confidentiality is already owed. Identical choices can reflect very different beliefs.</p>
        <h2>Evidence and competing predictions</h2>
        <p>In <a href="https://www.capgemini.com/de-de/wp-content/uploads/sites/8/2026/01/Final-Web-Version-Report-Consumer-Trends-2026.pdf#page=34">Capgemini’s consumer survey, figure 14</a>, 8% of weekly chatbot users selected a subscription for automatic ordering. The service there was ordering. Here the service is the ability to interrupt an order-related message. Transferring that percentage to this market would conflate delegation with supervision.</p>
        <p><a href="https://arxiv.org/abs/2611.09730">What to Delegate, What to Preserve</a> connects automation preferences with trust and anticipated savings. <a href="https://www.sciencedirect.com/science/article/pii/S0749597818303388">Logg, Minson and Moore</a> study how people weight algorithmic advice. Neither comparison tells us whether an AI check commands a premium over a deterministic one. People may expect an AI to understand context, or prefer a rule they can inspect. We therefore propose a two-sided test of implementation and expect acceptance to fall at the higher price.</p>
        <h2>A four-cell experiment</h2>
        <p>Adults with recent shopping-assistant experience see the same hotel scenario and a free manual review. Two independent fair draws assign one implementation and one fee. The intervention occurs locally, detects every explicit limit and never interrupts a safe message by assumption. A fee applies once even when the message passes. Each person sees one offer before the debrief. The options are pay, review personally or skip.</p>
        <p>The primary comparison subtracts fixed-rule acceptance from AI acceptance at each price and averages the two differences equally. Report the AI share at each price alongside it. Strong demand for both checks with a difference near zero would support interest in protection while leaving the case for an AI premium weak. Little demand at either price could reflect the appeal of free review or objections to charging. A positive AI difference alone would say nothing about actual technical superiority.</p>
        <p>Compare high and low fees within each implementation as a secondary analysis. Treat the difference between those price effects as exploratory. Two prices cannot identify a complete demand curve, a mean reservation price or a revenue-maximizing subscription. Analyze skips and exits separately. The public demonstration stores no research dataset.</p>
        <h2>What would strengthen the claim?</h2>
        <p>First, recruit a defined sample independently of the website. Elicit reasons after the choice, including the belief that protection should be included. Next, fund a real task with a cash bonus participants can keep. Randomize a genuine check fee against that bonus. Publish the simulated seller’s pricing policy after the task, preserve base compensation and use fictional budgets throughout. Compare actual retained spending with stated acceptance in a separate sample. This follow-up requires its own consent, review and implementation.</p>
        <p>Finally, offer a free built-in rule alongside the paid AI. Vary whether the checker is supplied by the buying platform or by an independent provider. Measure explicit leaks, inferred limits, false pauses, completion time and final prices separately. A valuable service should improve a buyer outcome after fees. A credible control should also be possible to refuse.</p>
        <h2>Who should pay?</h2>
        <p>A market for correcting preventable disclosure could reward the same platform twice. It could charge for delegation and then charge again for respecting the boundary that made delegation acceptable. The first design decision should be whether the original assistant can keep the number private by default. Only then can we ask what independent oversight adds.</p>
        <p>The experiment begins with a commercial question. It ends with a question about authority. When I tell an assistant how much I can spend, who else have I agreed to tell?</p>
        <p><a href="https://github.com/krishaamer/proxy-society/tree/main/research/agent-check">Protocol and analysis code</a> · <Link href="/research/where-does-consent-go">Where does consent go?</Link></p>
      </article>
    </main>
  );
}
