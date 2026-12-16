import Link from "next/link";

// Both destinations currently have only an English edition.
export function ConsentCaseLink() {
  return <div className="section shell"><Link className="research-track-card" href="/research/where-does-consent-go"><strong>When the interface disappears, where does consent go?</strong><p>A calendar invitation viewed from the recipient’s side.</p><span className="research-track-action">READ FIELD NOTE ↗</span></Link></div>;
}

export function StewardshipCaseLink() {
  return <section className="section shell"><p className="section-kicker">CROSS-PROJECT RESEARCH / STABILITY 3000</p><Link href="/research/ecological-stewardship" className="research-track-card"><strong>Delegated ecological stewardship</strong><p>How can ecological commitments survive institutional turnover, delegation and changing technology?</p><span className="research-track-action">READ PROPOSITION ↗</span></Link></section>;
}
