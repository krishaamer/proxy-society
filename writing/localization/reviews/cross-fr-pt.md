# Bounded French / Portuguese assistant cross-review

Date: 2026-11-04. This is a bounded independent assistant comparison against the frozen English source, not native-speaker certification or independent human review. No French or Portuguese files were edited.

Scope: all common and home values; civic indices 120–140, including the complete long legal/privacy paragraphs at 124, 126, 128, 130, 132, 134, 136 and 138; all 27 supplemental quotation caveats and headers. Reviewed semantic preservation, attribution, conditions, dates, technical values and natural phrasing within this bounded set.

## Concrete suggestions for the owning reviewer

1. French `common[30]`: source “VARI Film Club | Cinema, AI & Authorship” is translated as “Ciné-club VARI | Cinéma, IA et création”. “Création” changes the topic from authorship to creation, which weakens the specific question about who is the author. Suggested correction: “Ciné-club VARI | Cinéma, IA et statut d’auteur” (or another natural phrase explicitly retaining authorship).
2. Portuguese `home[7]`: “a identidade dos agentes e a sua identificação” renders both identity and disclosure as closely overlapping identity terms. The source distinguishes an agent's identity from disclosure of involvement. Suggested wording: “As regras de transparência do artigo 50 tornam a identidade dos agentes e a transparência sobre a sua intervenção uma questão atual de design social.” `home[58]` already clearly preserves knowing that an agent intervenes.
3. Both base `home[110]` values still contain `SYS: ONLINE / FIELD: OPEN`, whereas supplemental[23] correctly localizes the statuses (`EN LIGNE / OUVERT`; `EM LINHA / ABERTO`). If supplemental compilation does not always override this base key, align home[110] with the translated supplemental value. Preserve SYS/FIELD identifiers. This is an integration consistency observation; the supplemental translations themselves are correct.

## No substantive issue found in the reviewed legal and evidence qualifications

Both civic notices preserve the legitimate-interest basis and documented balancing qualification, special-category treatment of political opinions, the conditional wording for Article 9(2)(e), Article 85 and Estonian section 4, and case-by-case rather than blanket publication permission. Both retain the specific copyright exception, separate photo licences, limited parliamentary photo-archive terms, annual and event-triggered review, proportional retention, data-subject rights, normal one-month response with extensions/exceptions and identity checks, complaint route, international hosting qualifications and lack of automated profiling/targeted ads.

The reviewed supplemental caveats retain individual versus committee attribution, absence of a voting commitment, truncated extracts, the earlier proposed 4-5-year transition versus later 2035 deadline, and no implication that a remark defines every provision or a complete political platform. Dates and bill 828 SE remain accurate. Generic Korean educational-media descriptors are translated. Home[18] correctly refers to the central idea rather than an academic dissertation.

The remaining reviewed common/home content preserves the social question, attention-cost asymmetry, bounded authority, contextual plurality and real human handoff. Terms such as French “savoir-vivre” and Portuguese “etiqueta” are coherent local editorial choices. No further substantive issue was identified within this bounded scope.

## Snapshot provenance

- `app/localization/drafts/fr.json`: `d3e1b7e6e369eae1ac7a383d313e014f368a6749fd2e8a69e979e49baa291acb`
- `app/localization/supplemental/fr.json`: `9d1cb2a54dcf085970a0d7f21107fc556ade05137bbc1eb64270745e4b8fc95d`
- `app/localization/drafts/pt.json`: `7b000db89ba270348c1f99d65ab72594f727b89dd9896fe0aba955bdb3451de0`
- `app/localization/supplemental/pt.json`: `e15f920c475f7e336ede9868b35c7b3030e71261e30afec0f67504828a03f641`
