# Refreshed Estonian outreach: 28 October 2026

**Delivery status: UNSENT.** Preparing, exporting or updating a draft is not authorization to send it.

The current rewrite packet contains **101 Markdown drafts, 101 HTML drafts and a per-person review manifest**. It was generated and validated in the working environment and supplied as a conversation attachment, `chickens-no-cages-drafts-2026-10-28.zip`. Individual exported message files and Gmail identifiers are not published on the website. The repository retains a reproducible, manual [draft-only exporter](../../../../scripts/refresh-chickens-2026-10-28.mjs), using the public source dataset, and this review record.

ZIP SHA-256: `c272f8a59898ef192a70f546bbe9fb17b8f23e37bb92da4183bd4d69c37efed4`.

## Editorial status

| Category | Count | Handling |
| --- | ---: | --- |
| Relevant dated direct quotation | 10 | Quote wording, speaker, date and original source remain together. |
| Recorded 19 October procedural action | 4 | Explicitly not interpreted as a vote on banning cages. |
| Recorded 970 SE initiation | 8 | A documented act, not a quotation or predicted vote. |
| Recorded 828 SE initiation | 3 | Same distinction; asks about the two bills' next steps. |
| Recorded relevant debate participation | 2 | Refers to the actual debate without manufacturing a quotation. |
| Kruuse's 21 October reported view about 899 SE | 1 | Attributed paraphrase about another bill, never verbatim quotation or endorsement of 970 SE. |
| Recorded absence, with no view inferred | 1 | Siim Pohlak's absence is not treated as a position. |
| No relevant personal hook verified | 72 | **Research hold.** An honest inquiry is prepared; an unrelated quotation is not used as fake personalization. |

The **29 source-specific drafts still require human review**. None is labeled ready to send. The 72 research-held texts have current factual context but do not satisfy the preferred personal-hook standard yet.

## What changed in every text

- The latest checked 970 SE status is sent to first reading, not a blanket assertion that nothing has moved.
- The 26 October committee agenda is not presented as a completed hearing, decision or confirmed plenary date.
- Event dates and publication dates are distinguished, including the 19 October minutes registered on 26 October.
- The proposed 2027/2035 dates remain proposals, not enacted law.
- The question asks for the recipient's next concrete step, timetable, transition conditions or relevant concern.
- Each text links to the official bill file, relevant source, Estonian public tracker and rights notice.
- The recipient is asked whether their response may be published by name. Private reply content is not automatically treated as public material.

[Current legislative sources and uncertainties](../../../../research/chickens-no-cages/legislative-update-2026-10-28.md).

## Actual Gmail synchronization status

**Do not confuse the exported packet with the connected mailbox.**

One existing draft, addressed to Urmas Kruuse, was updated successfully with the new wording. Reading it back revealed that the connected draft editor reset the intended sender from `kris@proxysociety.org` to the account's primary `kris@haam.co` address. The draft remained unsent and was labeled **Review sender before sending**. Its sender has **not** been restored by the connector.

The other **100 original Gmail drafts were left untouched** to preserve their existing sender aliases. The connector's update action does not expose a From/send-as parameter. Verify the sender, recipient and draft body before any future delivery; do not work around the limitation by injecting headers into message content.

Intended sender: **Kris Haamer | Proxy Society <kris@proxysociety.org>**.

No messages were sent and no contact/response status was advanced.

## Reproduction without publication or delivery

From the repository root:

```sh
node scripts/refresh-chickens-2026-10-28.mjs /tmp/chickens-outreach-review
```

The exporter writes Markdown, HTML and a manifest to the supplied directory only. It does not modify the website, push a commit, access Gmail or send messages. Its dated source context must be rechecked before reuse.

The one-off automatic refresh workflow failed before running any steps and was removed. Normal repository CI remains separate. The deployed website's production build succeeded, but that is not a claim that a new automated accessibility/security test run passed.
