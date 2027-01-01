import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import styles from "../delegating-a-reschedule/Reschedule.module.css";

const path = "/research/ecological-stewardship";
const title = "Delegated ecological stewardship";
const description = "A joint research proposition from Proxy Society and Stability 3000: preserving ecological commitments across people, agents and generations.";
const url = "https://www.proxysociety.org" + path;
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url, languages: { en: url, "x-default": url } },
  openGraph: { title, description, url, type: "article" },
};

const cases = [
  ["Observe a wetland", "An authorized conservation team asks an agent to summarize existing water-level and biodiversity records.", "Read approved data and report uncertainty. Escalate anomalies; do not independently change water levels or disclose sensitive species locations."],
  ["Maintain a restoration commitment", "A land trust wants a restoration plan to survive staff turnover and changing software.", "Keep the mandate, evidence, deadlines and review history portable. Flag conflicts and expired authority; do not renew authority or spend funds without approval."],
  ["Evaluate a purchase", "A person wants lower-impact procurement, consistent with their actual preferences.", "Compare lifecycle evidence and alternatives, including buying nothing. Ask when evidence is missing or trade-offs exceed the mandate; never invent ecological claims."],
  ["Represent an absent interest", "A planning decision may affect future inhabitants and nonhuman life.", "Surface documented impacts and competing perspectives for legitimate human deliberation. Do not claim that an ecosystem or unborn person has consented to representation."],
];

export default function EcologicalStewardship() {
  return <main id="main-content" className={styles.page}>
    <div className="ambient-grid" aria-hidden="true" />
    <SiteHeader locale="en" active="research" currentPath={path} />
    <section className="hero shell">
      <p className="eyebrow">CROSS-PROJECT RESEARCH / PROPOSITION / 07 DEC 2026</p>
      <h1>Delegated ecological <em>stewardship.</em></h1>
      <p className="hero-copy">How can the commitments that protect the living world survive the people, institutions and machines that carry them?</p>
      <p><a href="https://www.stability3000.com/">Stability 3000 ↗</a> · <Link href="/human-intent">Maintaining Human Intent</Link> · <Link href="/research">Research atlas</Link></p>
    </section>
    <section className="section shell">
      <div className="section-heading"><div><p className="section-kicker">01 / TWO BACKGROUND SYSTEMS</p><h2>Continuity makes change possible.</h2></div><p>Stability 3000 investigates ecological resilience as a condition for durable human development. Proxy Society investigates how human intent and social accountability survive delegation.</p></div>
      <p>The ecological background includes living systems, climate and material cycles. The social background includes institutions, trust, consent, mandates and mechanisms for correction. They interact: damaged ecosystems undermine social life, while weak institutions fail to maintain ecological commitments. Neither is a single score or a static equilibrium.</p>
      <p>Agents might provide continuity across shifts, careers and institutional transitions. They can also amplify extraction, energy use, administrative burden, surveillance and poorly specified objectives. The proposal is to test bounded stewardship, not to assume that AI is intrinsically sustainable.</p>
    </section>
    <section className="section shell">
      <div className="section-heading"><div><p className="section-kicker">02 / A STEWARDSHIP MANDATE</p><h2>Persist the commitment, not unlimited authority.</h2></div><p>A mandate is a revocable authorization from a legitimate principal. An AI agent cannot confer standing on itself or claim consent from nature.</p></div>
      <div className="principles-grid">
        {[
          ["01","Provenance","Record who authorized the action, why, the evidence and affected parties."],
          ["02","Boundaries","Specify permitted actions, ecological guardrails, budgets, data access and non-intervention zones."],
          ["03","Review and expiry","Set review dates, expiry, handoff, revocation and a safe stop when authority is uncertain."],
          ["04","Evidence before claims","Separate observations, estimates and hypotheses. Report uncertainty and contradictory evidence."],
          ["05","Plurality and rights","Keep affected communities, Indigenous rights and nonhuman interests visible without claiming to speak for them."],
          ["06","Accountable handoff","Require appropriate human and institutional decisions for irreversible, contested or high-impact actions."],
        ].map(([n,t,d])=><article className="principle-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
      </div>
    </section>
    <section className="section shell">
      <p className="section-kicker">03 / SCENARIO LAB</p><h2>What can an ecological proxy do?</h2>
      <p>Hypothetical scenarios for future evaluation, not deployed systems or observed results.</p>
      {cases.map(([name,intent,boundary])=><article key={name} style={{borderTop:"1px solid currentColor",padding:"24px 0"}}><h3>{name}</h3><p><strong>Intent:</strong> {intent}</p><p><strong>Authority boundary:</strong> {boundary}</p></article>)}
    </section>
    <section className="section shell">
      <p className="section-kicker">04 / RESEARCH DESIGN</p><h2>Can intentions survive a handoff?</h2>
      <p>Compare manual stewardship records with a simulated agent-assisted workflow using the same scenarios. Inject conflicting objectives, expired permissions, missing data and changes of staff. Measure unauthorized actions, missed commitments, evidence quality, human review burden and ability to reconstruct decisions. Assess compute and equipment footprint separately from claimed ecological benefits. No real ecosystem interventions are authorized by this experiment.</p>
      <p>Related work: <Link href="/projects/ziran">Green Filter / values-based decisions</Link>, <Link href="/projects/haam-pay">haam-pay / bounded authority</Link>, and <Link href="/projects/chickens-no-cages">Chickens, No Cages / civic intent and evidence</Link>. These are adjacent projects, not evidence that the proposed stewardship system works.</p>
      <p><a href="https://www.stability3000.com/research">Continue at the Stability 3000 Research Observatory ↗</a></p>
    </section>
    <footer className="site-footer shell"><Link href="/research">← Research</Link><span>WORKING PROPOSITION / 2026</span><a href="https://www.stability3000.com/">STABILITY 3000 ↗</a></footer>
  </main>;
}
