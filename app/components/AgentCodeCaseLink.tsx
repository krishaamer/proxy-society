import Link from "next/link";

export default function AgentCodeCaseLink() {
  return (
    <section className="section shell" aria-labelledby="agent-code-case-heading" lang="en">
      <p className="section-kicker">POLICY COMPARISON / ESTONIA AND BEYOND</p>
      <Link href="/research/agent-code" hrefLang="en" className="research-track-card">
        <strong id="agent-code-case-heading">Who did the agent act for?</strong>
        <p>One traffic camera in Jeju led to 831 excessive fines. What can Estonia learn from it? We propose four safeguards for people using AI agents in public services.</p>
        <span className="research-track-action">READ POLICY COMPARISON ↗</span>
      </Link>
    </section>
  );
}
