# Ten further website editions

Status: **assistant translation and editorial review complete; release verification in progress**, 5–6 November 2026, Asia/Tokyo. Publication is tracked separately in [deployment history](https://github.com/krishaamer/proxy-society/deployments).

The user requested Russian, Simplified Chinese, Norwegian Bokmål, Turkish, Indonesian, Vietnamese, Arabic and Hindi, plus Brazilian Portuguese and Latin American Spanish editions. Parallel assistant language review was explicitly authorized earlier in this conversation.

The semantic source is the English website at `314c7028d7214311c26a5ffa4c7cceb25dfdef45`, using the existing frozen 1,475-string inventory, its 27-string supplement, six diagram labels and the nine-field 5 November Chickens update. Earlier research and quotation dates remain historical. The current outreach remains 101 verified sent letters with zero recorded replies; translation does not refresh the inbox or legislation.

| Edition | Catalog code | Route prefix | HTML language |
| --- | --- | --- | --- |
| Russian | ru | /ru | ru |
| Norwegian Bokmål | nb | /nb | nb |
| Turkish | tr | /tr | tr |
| Simplified Chinese | zh-CN | /zh-cn | zh-Hans-CN |
| Indonesian | id | /id | id |
| Vietnamese | vi | /vi | vi |
| Modern Standard Arabic | ar | /ar | ar, right-to-left |
| Hindi | hi | /hi | hi |
| Brazilian Portuguese | pt-BR | /pt-br | pt-BR |
| Latin American Spanish | es-419 | /es-419 | es-419 |

Each new edition covers all 21 existing content routes, including four essays, 11 project cases and the civic rights notice. Simplified Chinese is independently edited against English; the existing Traditional Chinese edition and its article-overview links remain as published. Regional Portuguese and Spanish editions derive from the earlier reviewed catalogs, with source comparison and regional editorial changes.

## Editorial method

Translations preserve durable human wishes and values, human agency, bounded and revocable authority, delegated participation, accountability and the return of judgment to a person. They preserve proposals, uncertainties, source names, numeric examples, legal qualifications and original Estonian quotations. The private voice guide informs direct, warm, humane prose and is not reproduced here.

All ten editions received a complete owner editorial pass after drafting. A separate assistant fully reviewed both regional editions; bounded cross-reviews of the eight other editions covered the core arguments, interface/scenario copy, legal notice, attribution supplements and current civic claims. See [regional review](reviews/cross-regional-editions.md), [Russian/Norwegian/Chinese/Indonesian review](reviews/cross-new-languages-one.md) and [Arabic/Hindi/Turkish/Vietnamese review](reviews/cross-new-languages-two.md) for exact coverage and corrections. Per-edition notes distinguish assistant translation and editorial review from native-speaker certification. Automated language identification can catch a language mix-up; it cannot establish grammatical quality or conceptual fidelity. Rendered reading copies are derivative review artifacts, not a second editable source.

## Arabic and typography

Arabic uses a document-level `dir="rtl"`, logical layout spacing, isolated Latin names and identifiers, left-to-right original Estonian quotations and dates, and auto-direction search inputs. Architectural diagrams retain their coordinate system with right-to-left Arabic labels and inherited text alignment. Arabic and Hindi SVG text retains natural shaping rather than mechanical stretching; external diagram images embed small font subsets. Arabic and Devanagari use locally served, licensed Noto fonts. Language choices have individual language and direction attributes.

Implementation follows [W3C document direction guidance](https://www.w3.org/International/questions/qa-html-dir) and [W3C inline bidirectional guidance](https://www.w3.org/International/articles/inline-bidi-markup/), checked 5 November 2026.

## Validation and release

Completed locally: strict 38-edition compilation, a 799-entry production build and TypeScript; source-data audit; targeted ESLint; all editorial structural/identifier checks and date-aware numeric comparisons; desktop Arabic direction and mixed-script search/quotation/date checks; Hindi at 320/390px and a same-page switch to Simplified Chinese; natural-script inline diagram and self-contained image checks. The Arabic architecture caption found slightly over its text-width budget was shortened without changing meaning. Temporary viewport overrides were reset.

Final regeneration after the reviewer edits and audit corrections passed a fresh production build and targeted lint. Pending release gates: full CI lint, build, source/smoke, accessibility, navigation, Estonian regression and all-language audits; production deployment and public-domain read-back.

Typography audits wait for `document.fonts.ready` before measuring text and require the Arabic/Devanagari faces to load. The deployed preview's font swap was checked directly; measurements must describe the final script font rather than an initial fallback.

The first full CI run passed build, source, smoke, accessibility, 794-route navigation and Estonian regression checks. Its 36-edition language audit found two issues: a preserved uppercase Plurality title isolated into its own Arabic text node, and a Vietnamese diagram label over its width budget on Linux. The Arabic banner now uses the title's canonical `Plurality` casing while the normative concept remains translated; Vietnamese uses the shorter equivalent `công ty / thiết chế`. These are correction records, not a claim that the subsequent release gates have already passed.
