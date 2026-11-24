# Delegated rescheduling: evidence and method

Recorded: 25 November 2026, Asia/Taipei.

Status: An observed field case, prepared for public explanation. It is not a controlled study, independent evaluation, or proof of a general effect.

Prepared by Kris Haamer with AI assistance. The principal is also the researcher. The assistant participated in the workflow and in interpreting its own actions.

Public route: `/research/delegating-a-reschedule`. Website source: [`app/(en)/research/delegating-a-reschedule/page.tsx`](../../app/(en)/research/delegating-a-reschedule/page.tsx).

Readable article: [Delegating a reschedule](../../writing/cases/delegating-a-reschedule.md).

## Research question

How can an AI proxy complete a specific change in a person's commitments while preserving the scope of its authority, continuity through a human handoff, and an accurate account of the outcome?

The case concerns moving one professional appointment. It sits within [HAAM Jobs](../../app/projects-data.ts) as professional representation and connects to the [agent-etiquette protocol](../../writing/propositions/agent-etiquette.md).

## Provenance and limits

The evidence is the user's and assistant's visible conversation, read-only email and calendar results, booking-page observations, and the resulting calendar-response records. The framework was checked against repository revision `07ab3fa4f6b75b991a19c566a71b394fcdc8291b`.

This public record is an anonymized reconstruction. It does not reproduce raw private correspondence or service payloads. The original interaction remains the private provenance; no public raw-data package is claimed. The counterpart, company, email addresses, exact appointment dates and times, meeting identifiers, booking links, verification values, and access credentials are omitted.

The researcher did not observe the recipient's subsequent calendar, attention, interpretation, or personal response. The trace does not show exactly which interface controls the user operated during the verification handoff. No controlled baseline, independent coding, active-time measurement, or participant interview was conducted.

## Observed sequence

| Stage | Observation | Evidence boundary |
| --- | --- | --- |
| Investigation | The user asked whether rescheduling remained possible. The assistant read related email and calendar information. | Investigation preceded selection of a replacement. |
| Initial recommendation | The assistant recommended replying directly although retrieved correspondence contained booking links. | This was a missed use of available evidence. |
| User correction | The user reminded the assistant of the booking platform. | The correction changed the investigation. |
| Availability | One link reported that a meeting had already been scheduled; another offered open slots. The assistant checked timezone and calendar conflicts. | Availability was observed at that moment, not guaranteed indefinitely. |
| Mandate | The user chose one replacement time. | Authorization was scoped to this appointment. |
| Preparation | The assistant filled the booking details and a first-person note explaining the replacement. | The user authorized the scheduling purpose, not every sentence separately. |
| Verification | The booking service required an email code. The email connection masked the code and the assistant handed the browser step to the user. | A technical authentication barrier caused this interruption. |
| Return | After the user reported completion, the assistant inspected the result. A confirmed replacement appeared. | Exact human UI actions are not established. |
| Reconciliation | The assistant accepted the new invitation and declined the old one with a rescheduling note and notification requested. | Attendee response changes do not establish organizer cancellation or recipient acknowledgment. |

## Outcome ledger

Verified: the replacement existed in the booking service and calendar; its date, time, and timezone matched the chosen slot; the user's new RSVP was accepted; the user's original RSVP was declined; the booking note appeared in the replacement event.

Submitted: a rescheduling note with the original invitation's calendar response, with notification requested. The returned event record verified the declined RSVP without exposing a persisted note or delivery acknowledgment.

Not verified: removal of the original event from the organizer's calendar; receipt or reading of the notification; personal approval of the change by the counterpart; recipient awareness of AI participation.

The booking note did not explicitly disclose AI involvement and did not invent an excuse for the change. The absence of disclosure is observable. Its effect on the recipient is unknown.

## Interpretation

The intended task was a change in a commitment, while the services exposed separate booking and response operations. Reconciliation was part of completion. Preserving the original until a replacement existed reduced one potential failure, but the sequence was not atomic and did not eliminate all partial-failure states.

Authorization and authentication must remain separate in the analysis. The selected time expressed the principal's mandate. The verification flow asked for evidence of email control. The masked code also constrained tool capability. This does not establish that the handoff boundary was ethically optimal.

Human work included substantive choice, correction of the proxy, and verification. Those contributions must remain visible when assessing useful autonomy. The trace supports no claim of time savings or reduced cognitive load.

## Proposed comparisons

1. Compare specific mandates, broad delegation, and repeated confirmation using unauthorized actions, unnecessary interruptions, and completion as outcomes.
2. Measure whether corrections trigger renewed investigation and successful repair.
3. Record active human time, repeated information entry, lost context, and successful continuation at handoffs.
4. Evaluate replacement state and original-obligation state separately; report personal acknowledgment as a distinct outcome.
5. Compare disclosure treatments through recipients' understanding of authorship, mandate, and responsibility.

These are proposed measures. No results are asserted.

## Project connections

- [Current principles](../../app/site-content.ts): authority, attention, disclosure, and handoff.
- [HAAM Jobs](../../app/projects-data.ts): professional representation without manufacturing a persona.
- [Maintaining Human Intent](../../writing/propositions/maintaining-human-intent.md): intent remaining traceable and contestable across systems.
- [Architecture of Delegated Presence](../../writing/proposals/architecture-of-delegated-presence.md): a possible analogue for booking or access at a library threshold. This case supplies no spatial comparison and establishes no architectural effect.

Publication should preserve these evidence limits. A completed booking must not become a claim of fully autonomous execution, personal recipient agreement, or proven efficiency.
