import Link from "next/link";

/** English-only proposition, separate from the translation inventory. */
export default function EcologicalStewardshipLink() {
  return (
    <section className="section shell" lang="en">
      <p className="section-kicker">CROSS-PROJECT RESEARCH / STABILITY 3000</p>
      <Link href="/research/ecological-stewardship" hrefLang="en" className="research-track-card">
        <strong>Delegated ecological stewardship</strong>
        <p>How can ecological commitments survive institutional turnover, delegation and changing technology?</p>
        <span className="research-track-action">READ PROPOSITION ↗</span>
      </Link>
    </section>
  );
}
