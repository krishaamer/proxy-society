import Link from "next/link";

export default function AgentCodeCaseLink() {
  return (
    <section className="section shell" aria-labelledby="agent-code-case-heading" lang="en">
      <p className="section-kicker">POLICY COMPARISON / ESTONIA AND BEYOND</p>
      <Link href="/research/agent-code" hrefLang="en" className="research-track-card">
        <strong id="agent-code-case-heading">Who did the agent act for?</strong>
        <p>Estonia’s proposed agendikood, with comparisons on AI identifiers, mandates and automated actions around the world.</p>
        <span className="research-track-action">READ POLICY COMPARISON ↗</span>
      </Link>
    </section>
  );
}
