# Delegating a reschedule

## Authority, verification, and the way back to the human

By Kris Haamer, developed with AI assistance. Recorded 25 November 2026, Asia/Taipei.

Status: Website field-note copy for `/research/delegating-a-reschedule`. An observed field case and interpretation, not a controlled study. The rendered copy is maintained in `app/(en)/research/delegating-a-reschedule/page.tsx`, with the reconstructed sequence in `app/components/RescheduleReplay.tsx`. This is an independent writing record developed from the interaction; the existing project framework was checked at revision `07ab3fa4f6b75b991a19c566a71b394fcdc8291b`. Publication is established by the accompanying implementation and deployment record.

---

Moving an appointment sounds like a small administrative task. In practice, it asks an AI proxy to change a commitment between people, act across several services, and speak in somebody else's name. The useful evidence appears where those responsibilities stop fitting into a single button.

I asked an AI assistant whether I could move a professional conversation. We found another slot, prepared a replacement booking, encountered an email-verification requirement, and completed the change with a human handoff. The assistant then accepted the new calendar invitation and declined the original.

The task succeeded in those observable terms. It also required me to correct the assistant's initial approach. This account preserves both parts. The other person and organization are unnamed; private messages, appointment identifiers, and access links are excluded.

## A decision became a mandate

My first question asked whether rescheduling was possible. It did not choose another appointment. The assistant could investigate the invitation, correspondence, and available booking routes before taking an action that changed the commitment.

After the options were checked, I selected a replacement time. A short instruction now carried a specific mandate: move this conversation with this person to the chosen day and time, and explain what happened to the earlier arrangement.

That instruction did not grant general authority over my calendar or professional representation. It did not authorize different meeting lengths, unrelated invitations, or promises about future work. The task had a purpose, a recipient, and a limited set of acceptable outcomes.

Proxy Society calls this a need for bounded authority. A proxy has to infer enough from context to be useful while keeping the scope of the delegation legible. The question is how to make that scope reliable without asking the person to approve every mechanical step. [Working principles](/#principles)

## A correction changed the route

The assistant first recommended replying directly to the other person. I reminded it that I had used a booking platform showing available times.

The links were already present in the correspondence the assistant had retrieved. Its initial answer had failed to use relevant evidence. My intervention was therefore repair work, rather than a new scheduling preference.

Inspecting the links changed the available action. One page said a meeting had already been scheduled and offered no further times. Another provided a working booking calendar. The assistant checked its timezone and the selected slot against my calendar.

This correction matters to the evaluation. A successful ending can conceal work the person did to obtain it. If an agent depends on the user noticing a missed route, that intervention belongs in the account of delegation. It cannot disappear into a claim that the system handled everything autonomously.

## Four questions at the verification boundary

The replacement form required an email-verification code. The assistant requested the code, but its email connection masked the value. It prepared the booking details and handed the browser step back to me.

Several questions had become entangled:

| Question | What it concerned here |
| --- | --- |
| Intention | The change I wanted in the appointment |
| Authorization | The actions the assistant was allowed to take for that change |
| Authentication | The service's requirement for evidence of control over the booking email address |
| Capability | What the assistant's available tools could actually perform |

I had authorized the chosen time before the code was requested. The code addressed account control. Its existence did not establish that I had reviewed every detail, and entering it would not expand the assistant's mandate.

The handoff was also technically enforced. The trace does not show that the assistant independently selected the ideal ethical boundary. It encountered a step its tools could not complete. Whether that interruption was the best way to preserve human agency remains a design question.

A future system might recognize a limited, revocable mandate to move one appointment within specified dates and hours. That could reduce mechanical intervention while retaining control. This is a hypothesis prompted by the case, not a capability demonstrated by it.

## Handoff needs a way back

Before returning control, the assistant had selected the time and prepared the name, email, and explanatory note. The context remained available in the booking form. I did not have to reconstruct the task from its beginning.

After I reported completion, the assistant inspected the resulting page and calendar. It checked what existed before proceeding with the remaining responses.

The trace does not record exactly which interface controls I used during the handoff. It does establish that a confirmed replacement was visible afterward. The outcome belongs to a workflow involving both human and agent action.

This suggests two standards for handoff. The person needs enough context and control to understand the step they are taking. The proxy also needs to resume responsibility for the remaining authorized work. Merely stopping at a difficult point can leave the human holding an unfinished task.

Continuity made this handoff useful. Its cost still needs examination: switching attention, finding an email, understanding the prepared action, and returning to the conversation are all work. [Maintaining human intent](/human-intent)

## The proxy also used my social voice

The booking included a brief first-person apology and an explanation that the new appointment replaced the old one. The assistant chose that wording within the scheduling purpose I had authorized. I did not approve it sentence by sentence.

No illness, emergency, or other excuse was invented. Even so, a polite apology is a social stance. Scheduling carries expectations about consideration, reliability, and the other person's time. Administrative delegation can cross into relationship meaning before the task looks especially consequential.

The booking note did not explicitly disclose AI involvement. That does not establish what the recipient already knew or inferred, or whether disclosure would have affected their response. It leaves a question for the research: what must a recipient understand about authorship, authorization, and responsibility in routine delegated communication?

The [HAAM Jobs case](/projects/haam-jobs) already treats professional representation as a problem of preserving the person behind the application. This smaller interaction tests the same concern in the language surrounding an appointment.

## A new booking is only part of the change

The working route created a separate replacement appointment. The original invitation remained in place while verification was incomplete. Once the replacement was confirmed, the assistant accepted it and declined the original, submitting a note about the change.

That order preserved the existing arrangement until another one existed. It also exposed the limits of the available operations. Booking, verifying, accepting, and declining were separate steps. Failure between them could have left an unresolved state.

| Outcome | Evidence at the end of the interaction |
| --- | --- |
| Replacement appointment | Confirmed by the booking service and visible in the calendar |
| Chosen date, time, and timezone | Checked against the selected slot |
| My response to the replacement | Accepted |
| My response to the original | Declined |
| Explanation of the replacement | Verified in the booking; submitted with the calendar response; notification requested |
| Removal from the organizer's calendar | Not verified |
| Recipient's personal acknowledgment | Not verified |

An attendee's decline is different from an organizer cancelling an event. A service-confirmed appointment is also different from evidence that the other person personally read and approved a change. These distinctions should survive the final report to the user.

## What this case can support

The observations support a limited success claim: a chosen replacement was confirmed, the calendar responses were reconciled, and the assistant continued after a human handoff. They also show a missed use of available evidence, a user correction, technical interruption, and representation without explicit external AI disclosure.

There was no controlled comparison with self-service booking or a human assistant. Active human time, recipient effort, and perceived control were not measured. The case therefore establishes neither a speed advantage nor an optimal balance of autonomy and oversight.

It does identify useful comparisons for further work:

- Can a specific mandate reduce unnecessary interruptions without producing unauthorized commitments?
- How reliably does a user correction change the proxy's investigation and action?
- How much context and active human work does a handoff require?
- Does evaluation check the original obligation as well as the new booking?
- What disclosure helps recipients understand who authorized the action and who remains responsible?

These questions treat completion, correction, attention, and representation as parts of the same interaction.

## From a booking page to a shared place

The sequence has a possible architectural counterpart. An agent reserving a library room or communicating an access need also encounters boundaries where purpose and authority must be understood, and where control may return to a person.

The [Architecture of Delegated Presence](/architecture) proposal asks how those boundaries become spatially legible. This digital case offers an interaction to study; it does not validate a particular reception layout, entrance, or transfer space. An architectural claim would require a comparison showing that a spatial decision changed the outcome.

The proposition carried forward is practical: a proxy should remain responsible for the intended change across systems, including correction, verification, and the earlier commitment. Its authority must stay limited, and returning control to the person must not quietly abandon the work.

## About this account

This field note was developed by Kris Haamer with AI assistance from one observed interaction. The principal is also the researcher, and the assistant helped produce the interpretation of its own actions. There is no independent participant study or recipient interview. Observations, interpretations, and proposed comparisons are distinguished throughout.

Related work: [Agent etiquette](/#principles), [HAAM Jobs](/projects/haam-jobs), [Maintaining Human Intent](/human-intent), and [Architecture of Delegated Presence](/architecture).
