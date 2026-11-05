# Cross-regional editions: pt-BR and es-419

Completed fresh assistant source-pairing and editorial review on 6 November 2026. The review was internal: no corpus was sent to an external translation endpoint or provider. It does not constitute native-speaker certification or independent human review.

English sources controlled semantics; the earlier pt/es regional adaptations were starting drafts. Scope coverage is complete in both editions:

| Scope | Strings per edition |
| --- | ---: |
| common | 45 |
| civic | 251 |
| home | 129 |
| projects | 203 |
| contact | 33 |
| research | 44 |
| etiquette | 39 |
| lineage | 66 |
| vari | 92 |
| intent | 217 |
| architecture | 132 |
| proposal | 87 |
| permeability | 137 |
| Primary total | 1,475 |
| Rendered-page supplements | 27 |
| Diagram assets | 6 |
| 5 November civic status fields | 9 |

Review included every primary source-target entry, the legal/privacy notice and all legislative/quotation qualifications, six delegation scenarios, personal and collective intent, the agency/proxy/harness distinctions, fragmented headings, diagram labels, architecture terminology, all supplements and the dated civic update. Original publication titles, proper names, IDs, coordinates, dates and source tokens are retained. Existing Estonian labels were translated by meaning while original publication titles and technical values stayed intact.

The Portuguese pass corrected residual European Portuguese vocabulary, sentence constructions and agreement errors; the Spanish pass removed remaining Spain-specific vocabulary while keeping neutral Latin American wording. Both passes corrected two shared semantic issues: trade-offs had become commitments, and routine friction had become obstacles one supposedly automates. Historical social proxy is rendered as representação social / representación social in its visualization context; authorized actors elsewhere remain representantes. Human agency is the ability to decide and act, rather than an AI agent. Human intent stays vontade/voluntad for lasting purposes and values, with intenção/intención for particular actions. Humane architecture is expressed as design centered on people, avoiding a literal reading that merely means human-built architecture.

All legislative qualifications remain intact: a proposed first-reading date is not a completed reading; proposed 2027/2035 rules are not enacted requirements; agenda votes are separate from substantive cage-ban votes; an individual's remarks are separate from a committee position; missing replies do not establish opposition. The Estonian/EU legal setting remains explicit, including GDPR articles 6(1)(f), 9, 9(2)(e), 85, Estonian Personal Data Protection Act section 4 and Copyright Act section 19. This work translates the supplied notice and makes no new legal determination.

Validation performed after edits:

- Parsed all eight regional JSON files as UTF-8 JSON; no empty primary translations.
- Confirmed all 13 primary scopes, exact source array lengths/order, all 27 supplements, the six required asset keys, and the nine civic status keys in both editions.
- Compared numeric-token multisets at each of 1,511 source-target pairs per edition (primary + supplements + civic status): zero mismatches.
- Compared URLs and email addresses in those same pairs: zero mismatches.
- Checked source-equal strings; remaining equality is proper names, publication titles, contact/address data, technical/identity tokens or valid identical wording.
- Checked repeated English strings. The remaining different translations are contextual: HANDOFF means returning judgment to a human in the principles and spatial transfer in the architectural sequence; Spanish LA ARQUITECTURA is the first half of a split title.

Only assigned translation/review files were edited. Diagram asset values were reviewed and retained. No language activation, shared-code edit, build, commit, deployment or rendered-page validation was performed in this review. The root task owns integration and rendering checks, including fit of the fuller humane-space wording. Human regional review would still be useful before public publication; it is not claimed here.
