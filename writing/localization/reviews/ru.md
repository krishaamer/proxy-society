# Russian edition — assistant translation/editorial review

Status: complete translation draft, 6 November 2026. Source: frozen ordered `writing/localization/multilingual-source.json`, 27-entry `supplemental-source.json`, and the nine-field 5 November civic update. This is an assistant translation and editorial review, not native-speaker certification or independent human review. No activation, build, commit or release was performed by this reviewer.

## Terminology and voice

- **Human intent:** «воля человека», understood as enduring wishes, purposes and values. Immediate requests and individual intentions use «намерение» where appropriate. The essay explicitly preserves the immediate/persistent/collective/intergenerational distinction. Home, project cards and headings use the same central term.
- **Agency:** «способность решать и действовать» or «способность действовать», distinct from an AI «агент». **Proxy:** «представитель», meaning an authorized representative. **Delegated presence:** «делегированное присутствие».
- **Authority/mandate:** «полномочия» and «поручение» according to context. Bounded, revocable, logged permission remains explicit in the threshold diagram; a proposed payment or task is not permission.
- **Harness:** «среда управления», including rules, tools, permissions, checks and institutions; «общественная среда управления» at societal scale. The runtime passage explicitly says «во время исполнения».
- **Handoff:** contextual «передача»/«возврат человеку»; the prose retains real decision-making, authorship and responsibility, not a cosmetic approval button.
- **Social permeability:** «социальная проницаемость», defined by meaningful encounters between strangers. Footfall, ratings, illustrative rates and repeated observation remain distinct.
- Civic title: «Куры без клеток». Public project/brand names, original paper/book/video titles, names, address, citation identifiers, licences and system tokens stay unchanged. Russian UI uses «ИИ»; protected tokens such as ALLOW/ASK/DENY, API, MCP and GDPR remain exact.

## Review performed

Translated all 13 scopes in the frozen order, without replacing explanatory paragraphs with summaries. Performed a second source/target editorial comparison on the central intent and architecture arguments, the proposal status, research questions, legal/privacy notice, committee/procedural-vote limitations, and current civic update. Revised the central terminology consistently; clarified runtime governance; changed payment evidence wording to avoid claiming full anonymization; softened «приписала» to neutral reporting of the press service's attribution; corrected the sentence about verified sent copies.

Preserved the following concrete distinctions: draft versus contact; absent reply versus opposition; an individual's statement versus committee position; a procedural work-programme vote versus a cage-ban vote; a proposed reading date versus a completed reading; proposed 2027/2035 provisions versus enacted law. The current 5 November override records the verified 101-letter outreach without rewriting the original quotation dates. The dated override must supersede the older October status copy when integrated.

The GDPR passage preserves Article 6(1)(f), Article 9, Article 9(2)(e), Article 85 and Estonian § 4; all remain conditional rather than blanket publication permission. Copyright § 19 remains a specific quotation exception, not general US-style fair use. Access, rectification, erasure, restriction, objection, the one-month qualification and complaint route remain present. Photo licences and technical conversion history remain distinct from endorsement.

## Structural validation

- Exact source scope order and lengths: common 45, civic 251, home 129, projects 203, contact 33, research 44, etiquette 39, lineage 66, vari 92, intent 217, architecture 132, proposal 87, permeability 137: **1,475 non-empty strings**.
- Numeric-token multiset matched each primary source string, including dates, coordinates, law references, identifiers and CSS literals.
- Exact-word system-token checks passed for ALLOW/ASK/DENY, GDPR, MCP, API, SYS, FIELD and TRACE_ID; email/URL/placeholder preservation passed.
- Supplement: **27 strings**. Asset labels: **6 keys**. Dated civic update: **9 matching keys**.
- Reviewed unchanged long strings: original publication titles, legal/proper names, registered address, technical identifiers, coordinates and copyright lines; no untranslated English explanatory paragraph remains.

## Remaining review limits

No independent Russian native-speaker or legal review was performed. «Среда управления» and «воля человека» are deliberate explanatory choices for emerging terminology; a human editor may prefer another consistent rendering. Concise SVG labels require rendered-page checking for fit. This review does not certify the legal basis or independently reverify the underlying research claims. Browser/rendered QA and integration are handled separately.

## Separate assistant editorial review — 6 November 2026

A fresh assistant pass compared all common/home/contact/research/etiquette copy, the full Human Intent essay, the architecture/proposal/permeability core passages, civic legal notice, all supplemental caveats, all six asset labels and all nine current civic fields with the frozen sources. Corrected a stronger-than-source architectural claim in proposal[51], the missing open-plaza comparison in permeability[119], trade-off calques, built-environment/legal-form consistency, historical conceptual reference labels, hen-housing wording, and current keeper/numeral grammar. Technical contact/page/website values remain literal. Per-entry numeric, protected-token, shape and nonempty checks pass. Exact scope, changed entry references, validation and limitations are recorded in `cross-new-languages-one.md`. This is a separate assistant editorial pass, not independent human or native-speaker certification; catalog generation and rendered QA remain integration work.
