# Czech assistant translation/editorial review

Status: complete local translation draft; 2026-11-04. This is an assistant translation and editorial review, not native-speaker certification or independent human review.

Sources: frozen `multilingual-source.json`, SHA-256 `0c9764a3d490c61ecc2650fa8cdee9cba8fa78aff01063cf4b1c79791ec814d2`; ordered `supplemental-source.json`, SHA-256 `d65b6547b6291e8cf786b045dd35ea28a919fdac240ee8a7843dc7154758007b`; six separately supplied SVG labels. Project AGENTS.md and translation-instructions.md were read.

Deliverables: `app/localization/drafts/cs.json` (13 complete scopes, 1,475 values), `app/localization/supplemental/cs.json` (27 values), `app/localization/assets/cs.json` (six labels). No frozen inventory, shared code, route, compiler, unassigned language, publication or commit was changed.

Terminology: lasting human intent is “lidský záměr”, while a particular intention is “úmysl”. Human agency is “schopnost jednat”, distinct from an AI “agent”. An authorized proxy is “zástupce”; delegated presence is “delegovaná přítomnost”; authority is “pravomoc”; harness is “rámec řízení”. Social permeability is “sociální prostupnost” and describes the possibility of encounters rather than pedestrian counts. SVG PROXY is “ZÁSTUPCE”, and paired labels preserve `/`.

The editorial review checked complete paragraphs, natural split headings, diagram labels and consistent recurring terms against the source. The home link “Přečíst hlavní tezi” concerns the central proposition; doctoral work remains a “disertace” in its degree context. External publication titles, names, addresses, brands, technical values and original quotation data are retained. `contact` and `page` are unchanged technical values. SYS/FIELD identifiers remain, with their statuses and descriptive field names translated.

The civic notice received a separate legal/evidence read-back. GDPR Articles 6(1)(f), 9, 9(2)(e), 85, Estonian section 4 and Copyright Act section 19 retain conditional, case-by-case scope rather than blanket permission. Data-subject rights, retention conditions, individual photographic licenses and non-endorsement remain. The 23 October quotation research and 28 October legislative checks stay separate. A scheduled agenda item is not a completed reading; an agenda vote is not a substantive cage-ban vote; an unsent draft is not contact. Supplemental notes retain incomplete-excerpt warnings, speaker/committee distinctions and the proposed 4-5-year transition versus later 2035 deadline, without inferred individual votes.

Validation: valid UTF-8 JSON, exact 13-scope order and array lengths, 1,475 nonempty values, 27 supplemental values, six assets and no placeholders. Per-string numeric-token multisets match. Standalone ALLOW/ASK/DENY, GDPR, MCP, API, SYS, TRACE_ID and FIELD: tokens were checked. Unchanged long strings are original titles, names, registered addresses or identifiers; no copied long source paragraph remains. “Foto” is also natural Czech and is retained in the Sillerkiil credit.

Remaining limits: rendered routes and SVG label fit were not inspected here; integration QA belongs to the parent task. The frozen dated record was translated, not freshly verified or legally certified. No concrete content blocker remains.

## Design direction and applicable-condition follow-up, 2026-11-04

Corrected common[24] and home[103] from interaction with machines to interaction design for machines acting on behalf of humans. Civic[128] now explicitly requires satisfying a further condition that applies to the case, avoiding a merely usable/useful reading. Projects[32] makes what the person does not want binding through every handoff, preserving access/portability-only. All eight owned languages were scanned at the matching frozen-source locations. Validation passed again for exact 13-scope ordering/lengths, 1,475 base + 27 supplemental + 6 asset values, per-string numeric tokens and technical identifiers (normalizing the English plural APIs for the identifier check). Source inventories and legal references are unchanged; this remains assistant editorial review, without native/human certification.

## Generic diagram handoff follow-up, 2026-11-04

Checked architecture[57,99,101] against their exact diagram context. In [100], HANDOFF transfers objects, information or responsibility at an explicit spatial boundary; [101–102] separately return authorship to the person. Changed [99] from “PŘEDÁNÍ ČLOVĚKU” to generic “PŘEDÁNÍ”, avoiding a return-to-human meaning at this earlier transfer stage. [57] already used a generic transfer verb and [101] already expressed the separate RETURN stage, so both remain unchanged. Exact 13-scope ordering and all 1,475 base values were revalidated. This is a narrow assistant source-context correction, not a broader rewrite or native/human certification.
