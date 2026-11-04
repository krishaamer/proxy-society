# French assistant translation and editorial review

Status: complete local draft; not activated or published. Reviewed 2026-11-04.

Source: ordered `writing/localization/multilingual-source.json`, SHA-256 `0c9764a3d490c61ecc2650fa8cdee9cba8fa78aff01063cf4b1c79791ec814d2`, source revision 717bb25. Output: `app/localization/drafts/fr.json`.

All 13 scopes and 1,475 strings are translated in source order. JSON parsing, exact per-scope lengths, nonempty strings, numerical-token preservation and repeated-source consistency were checked. The only deliberately different repeated heading is ARCHITECTURE: the proposal's split title reads « L’ARCHITECTURE / DE LA PRÉSENCE ». Footer alignment mistakes found in the review were corrected before completion.

Terminology: « aspirations humaines » conveys lasting human wishes, purposes and values; « intention » remains available for a specific request. Agency is « capacité d’agir »; an AI agent remains « agent ». Proxy is « représentant », never a networking proxy. Delegated presence is « présence déléguée », authority is « autorité », and harness is « cadre de gouvernance ». Handoff returns the act and responsibility to the human. Social permeability remains « perméabilité sociale », with explicit distinctions from footfall and venue ratings.

Editorial review covered every translated paragraph against the source, with particular attention to civic data protection, copyright, retention and the 23/28 October evidence qualifications. GDPR article references, §19, dates, proposal numbers, the distinction between procedural votes and substantive positions, and conditional legal grounds are retained. Source quotations are not translated or newly invented; the catalog translates explanatory interface text. Publication titles, personal names, brands, addresses, identifiers, CSS and system tokens remain as required. Tentative research proposals and the unconfirmed VARI session retain their status.

No missing paragraphs or known blocking issues remain. This is an assistant translation/editorial review, not independent human or native-speaker certification. Visual fit in rendered diagrams and final human language review remain downstream checks.

Follow-up editorial refinements: the home link now reads « Lire l’idée centrale » because it targets a proposition, not a degree dissertation; the hero question is « Comment agir avec courtoisie ? ». The civic notice introduces RGPD alongside preserved GDPR. Six separately supplied SVG labels are translated in `app/localization/assets/fr.json`, with « représentant » consistent with the prose. The frozen prose inventory is unchanged.

Supplemental coverage: all 27 ordered strings from `writing/localization/supplemental-source.json` are translated in `app/localization/supplemental/fr.json`. This includes every quotation-context caveat, individual-versus-committee attribution, truncated-excerpt warning, and prohibition on inferred votes. Descriptive SYS/FIELD header values are localized while the identifiers remain intact; the generic Korean educational-media descriptor is translated. Length and numerical-token checks pass.

Independent sample feedback applied: the cinema title and VARI discussion now explicitly preserve the role of the author instead of collapsing authorship into creation. Human handoff retains «paternité de l’acte». The Article 50 sentence distinguishes identity from transparency about an agent's intervention. Raw SYS/FIELD rows now match their localized supplemental equivalents.

Representative-interaction scan: common[24] and home[103] retain design FOR machines acting on behalf of people. Related home[13]/[36] headings now explicitly say design FOR agents, avoiding the earlier possible reading as only human interaction WITH agents. The historic human-uses-computer versus computer-acts-for-human distinction remains.

Explicit-prohibition check: projects[32] describes actions the person does not want, with access/portability-only and no unauthorized deletion boundaries retained; it does not characterize the person as having malicious intentions.

Contextual diagram/title follow-up: architecture[57]/[99] now keep generic handoff/transfer distinct from the separate RETURN stage [101], because objects, information or responsibility may pass at [100]. Standalone architecture[120] was checked separately from the reordered intent[120–121] title; its existing noun phrase is appropriate.
