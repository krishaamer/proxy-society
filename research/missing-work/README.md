# MISSING: proposed organizational delegation study

Status: proposed research protocol, version 0.2. Prepared 13 October 2026; revised 24 December 2026 (Europe/Tallinn).

No external participants have been recruited, no company study has been conducted, and no participant findings are claimed. This document specifies a bounded qualitative pilot; it does not authorize recruitment, organizational intervention, or unilateral staffing changes.

## Position and question

MISSING is a HAAM product and a Proxy Society research case studying **how human purposes become accountable work, and how AI-proposed responsibilities become authorized mandates**.

An organization distributes purposes across people, teams, and systems. MISSING examines apparent gaps in that distribution from public evidence. Proxy Society asks whose purpose is being represented, who may decide, how disagreement remains visible, and how responsibility survives delegation.

The central question is: **what must happen between an AI proposing useful work and people legitimately authorizing someone to carry it out?**

Programme affiliation does not establish a transfer of product ownership or operational responsibility.

## Current system, public-evidence screenings, and remaining research gap

1. **Public-evidence diagnosis and falsification (`https://www.missing.work/`)**:
   The deployed product reads public company and hiring evidence, separates visible awareness from accountable ownership, tests hypotheses against counter-evidence, and prepares surviving briefs for human review. Public absence remains an inference about visibility rather than proof of internal ignorance.
   - *November 2026 public-evidence screenings (`docs/case-studies/2026-11-11/` in `krishaamer/missing.work`)*: Across 13 company groups examined solely from public documentation and employer briefs (an initial 3-company study of Katana, Scoro, and Modash plus a 10-company screening batch), counter-evidence narrowed or ruled out most standalone new-role proposals—including 7 of 10 in Batch 01 where responsibilities were already recognized or public evidence was insufficient. None of those companies participated in an internal review or endorsed a mandate.

2. **Facilitator-held private review persistence (`/review/[id]`, verified 25 October 2026)**:
   Production persistence (`docs/releases/2026-10-25-company-review.md`, Supabase migration `20261025120000_missing_work_reviews.sql`, and Edge Function `missing-work-reviews`) now supports a structured review record: objective, hypothesis-level corrections and disagreement, chosen move (clearer existing mandate, workflow change, narrower inquiry, new role, or *no intervention*), self-reported owner and approver fields, immutable approval snapshots, static brief export, and 30-/90-day outcome check-ins. Row-level security and an `HttpOnly` browser credential keep private review notes out of public analysis responses and model prompts.

3. **What the software still cannot establish (and why the pilot matters)**:
   A generated **role brief** describes candidate responsibilities and desired outcomes, and a facilitator-held `/review/[id]` record logs what one session agreed. Neither establishes multi-party organizational representation, independent worker contestation, or verified institutional authority. Reviewer names and authority in the product are self-reported, access lives in one facilitator browser rather than authenticated multi-party accounts, and independent baseline human mapping before AI exposure happens outside the tool. Those organizational delegation questions remain the subject of the qualitative pilot below.

## Research questions

- Which apparent gaps survive correction by people familiar with the organization?
- Does MISSING surface useful work beyond a lightweight ordinary human mapping, or mainly rephrase it?
- Where does an inferred organizational goal differ from the purposes stakeholders actually endorse?
- Which disagreements concern evidence, priorities, burden, ownership, or the right to decide?
- What information lets people accept, revise, reject, or defer a proposal without treating the AI as an authority?
- When work is accepted, do bounded authority and a named owner make responsibility clearer?
- Can later review distinguish an approved purpose, completed tasks, and evidence of the intended outcome?

## Small qualitative pilot

Proposed scope: one willing organization, one to three bounded work handoffs (starting with the 60-minute single-decision format in `docs/pitch/2026-11-16/pilot-brief.md` where appropriate), and a small group spanning a decision sponsor, existing workflow owners, and people affected by the proposed work. Participant roles and missing perspectives must be documented. This is an exploratory sample, not a representative organizational benchmark.

### 1. Record human purposes first

Before either mapping, record the work question, intended benefit, relevant stakeholders, constraints, competing priorities, existing responsibilities, and what would count as improvement. Preserve differences between individual accounts; do not manufacture a single organizational intent.

Identify who can authorize the particular decisions under discussion and how that authority is established. Record uncertainty, excluded perspectives, and decisions that require another party. A sponsor's participation does not establish authority over every affected person.

### 2. Preserve two independent initial mappings

Capture a dated snapshot of the public evidence available to MISSING and preserve its initial output, including sources, confidence, counter-evidence, model/fallback identity, and source coverage.

Have a human reviewer make a short ordinary mapping from the same public snapshot and work question before seeing MISSING's output: visible owners, possible gaps, uncertainties, and suggested next steps. Record time spent and prior organizational knowledge. Give both mappings the same evidence boundary; do not quietly give one access to internal documents.

Keep the independently recorded human purposes separate from the public diagnosis.

### 3. Review with internal knowledge and disagreement

Discuss both mappings with participants in a facilitated session. Vary which is shown first across work questions where practical, and record order. Ask participants to identify incorrect observations, existing ownership, neglected work, redundant proposals, and conflicts with the recorded purposes.

Preserve the original outputs alongside corrections. Distinguish public evidence, participant accounts, internal documentary evidence, and researcher interpretation. An internal assertion becomes a recorded account unless its verification is documented.

Record minority views and changes to the proposed purpose. An unresolved conflict must remain visible in the decision record. Allow a participant to identify a burden without requiring them to endorse the intervention.

### 4. Make a decision record

For each proposal, record **accept, revise, reject, defer, or no intervention**, with reasons and the decision-maker's authority basis. Revision produces a new version linked to the original; deferral includes the missing evidence or decision and a review condition.

Acceptance of a diagnosis does not authorize an intervention. If work is accepted for action, separately record the approved purpose, accountable owner, participating roles, permitted actions and decisions, resource/access limits, prohibited commitments, review date, and escalation route. Record who may amend or withdraw the mandate and how affected people can challenge it.

The owner must acknowledge the responsibility and limits. If authority or ownership remains unresolved, preserve that status rather than recording an authorized mandate. *No intervention* is a first-class outcome even when a gap appears plausible.

### 5. Review outcomes later

For accepted work, agree a modest follow-up at 30 days and, where relevant, 60–90 days. Record whether work started, what happened, deviations, costs to affected people, unexpected effects, and available outcome evidence.

Compare observations with the **approved purpose and its version**, rather than judging against the AI's unedited initial recommendation. Separate authorization, execution, task completion, and outcome evidence. Rejection, deferral, or a withdrawn mandate also provides evidence about the delegation process.

## Per-case evidence record

Keep these fields in a private case record; publish only a separately reviewed summary.

| Field | What to preserve |
| --- | --- |
| Case and provenance | Pseudonymous case ID, dates, researcher, protocol/product revision, and source snapshot references |
| Human purposes | Each stakeholder's stated purpose, constraints, expected benefit, and proposed evidence of improvement, recorded before mapping |
| Representation | Participating roles, affected stakeholders, missing perspectives, and known conflicts of interest |
| Existing responsibility | Visible and internally reported owners, evidence basis, and uncertainty |
| Initial mappings | Unedited MISSING output and independent human mapping; inputs, sources, time, prior knowledge, and review order |
| Corrections | Claim corrected, original source, correction account/evidence, verification status, and effect on the hypothesis |
| Disagreements | Evidence or value dispute, position by participant role, burden identified, resolution or unresolved status |
| Decision | Proposal/version, accept/revise/reject/defer/no-intervention, rationale, date, decision-maker, and authority basis |
| Authorization | Approved purpose/version, grantor, acknowledging owner, participants, permitted/prohibited actions, limits, and review/expiry conditions |
| Contestability | Challenge, escalation, amendment, and withdrawal routes; any challenge and its disposition |
| Follow-up | Actions, delays, deviations, outcome observations, affected-person accounts, and confidence/limitations |
| Interpretation | What each mapping contributed, alternative explanations, and evidence supporting or weakening the research interpretation |
| Record handling | Participation agreement, permitted uses, private storage location, access, and agreed retention/withdrawal arrangements |

## Assessment criteria

- **Diagnostic contribution:** proposals retained after internal review, useful corrections, unsupported gaps, and duplication of the human mapping.
- **Purpose fidelity:** whether accepted work serves a recorded human purpose; where purposes changed, whose account changed and why.
- **Accountability:** whether responsibility and authority are explicit and acknowledged, including boundaries and unresolved dependencies.
- **Contestability:** whether disagreement and refusal can affect the decision; record challenges and responses rather than counting approval clicks.
- **Practical burden:** time spent reviewing and correcting each mapping, work imposed on others, and participants' accounts of usefulness.
- **Outcome evidence:** what changed against the approved purpose, what remains unknown, and whether harms or trade-offs prompted revision.

Use a short cross-case comparison supported by case traces and participant accounts. More proposals, faster generation, or higher acceptance rates do not indicate a better process. A justified rejection or decision to leave existing ownership alone is a successful falsification outcome.

## Interpretation and limits

This pilot can test the feasibility of the method and identify failure modes. It cannot establish population-wide benefit, hiring effectiveness, causal organizational improvement, or the superiority of AI over human organizational judgment.

The human comparison helps identify added and duplicated contributions. Differences in prior knowledge, facilitation, order, effort, and researcher involvement remain possible explanations. Public evidence is incomplete; internal participants can also disagree or be mistaken. Record those limits alongside the interpretation.

AI hypothesis testing concerns the plausibility of a diagnosis. Legitimate authorization concerns who may make commitments and under what conditions. Evidence supporting one does not establish the other.

No hiring, candidate evaluation, or restructuring is necessary for this pilot. Any real organizational action requires its own authorized process.

## Private records and public reporting

Store raw participant accounts, internal documents, identities, authorization records, and commercially sensitive observations outside this public repository in agreed private storage. Pseudonyms alone may not prevent recognition of a small organization; review summaries for identifying detail before publication.

Agree participation, record access, permitted quotation, retention, and withdrawal arrangements before collecting participant material. Public reporting must separate observed facts, participant accounts, and researcher interpretations, and state which decisions or outcomes were not observed.

This repository holds the proposed protocol and publishable research summaries only. The present record contains no external participant data or pilot findings.

## Sources and related records

- [Public trilingual case source](../../app/missing-work.json): rendered at `/projects/missing-work`, `/et/projects/missing-work`, and `/zh-tw/projects/missing-work`.
- [MISSING proposition and source record](../../writing/propositions/missing-work.md): conceptual framing, Work & Delegation triad, and verified repository provenance.
- [Comparative labour research](../../writing/cases/algorithmic-work.md): explanation, worker voice, and contestability across Estonia, Korea, Jeju, and Manila.
- [Agent identity and authority](../../writing/cases/agent-code.md): distinguishing technical delegation from proof of underlying obligation or mandate.
- [Maintaining human intent](../../writing/propositions/maintaining-human-intent.md): the wider proposition on traceable, contestable, human-governed intent.
- Product sources verified in `krishaamer/missing.work` (at `2f766a8` / `0c26c10`): `README.md`, `docs/COMPANY_REVIEW.md`, `docs/releases/2026-10-25-company-review.md`, `docs/case-studies/2026-11-11/`, and `docs/pitch/2026-11-16/pilot-brief.md`.
