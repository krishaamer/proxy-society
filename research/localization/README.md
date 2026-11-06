# Website languages

Current expansion: [ten further editions](../../writing/localization/next-language-editions.md), translated and assistant-reviewed on 5–6 November 2026. The coverage below describes the 38-edition source tree; public release is tracked separately in deployment history.

Status: **38 language and regional editions in source, with assistant editorial review**. [Deployment history](https://github.com/krishaamer/proxy-society/deployments). Updated 6 November 2026 (Asia/Tokyo). [Translation record](../../writing/localization/multilingual-rollout.md) · [Reading copies and previews](../../writing/localization/copy/README.md).

## Coverage

| Language | Code | Website status |
| --- | --- | --- |
| English | en | Existing source, 21 routes |
| Estonian / Eesti | et | 21 local translated routes, including the existing civic page and rights notice |
| Traditional Chinese / 繁體中文 | zh-TW | Existing 17 routes; four articles link to the Chinese research overview |
| Bulgarian / български | bg | 21 local translated routes |
| Croatian / hrvatski | hr | 21 local translated routes |
| Czech / čeština | cs | 21 local translated routes |
| Danish / dansk | da | 21 local translated routes |
| Dutch / Nederlands | nl | 21 local translated routes |
| Finnish / suomi | fi | 21 local translated routes |
| French / français | fr | 21 local translated routes |
| German / Deutsch | de | 21 local translated routes |
| Greek / ελληνικά | el | 21 local translated routes |
| Hungarian / magyar | hu | 21 local translated routes |
| Irish / Gaeilge | ga | 21 local translated routes |
| Italian / italiano | it | 21 local translated routes |
| Latvian / latviešu | lv | 21 local translated routes |
| Lithuanian / lietuvių | lt | 21 local translated routes |
| Maltese / Malti | mt | 21 local translated routes |
| Polish / polski | pl | 21 local translated routes |
| Portuguese / português | pt | 21 local translated routes |
| Romanian / română | ro | 21 local translated routes |
| Slovak / slovenčina | sk | 21 local translated routes |
| Slovenian / slovenščina | sl | 21 local translated routes |
| Spanish / español | es | 21 local translated routes |
| Swedish / svenska | sv | 21 local translated routes |
| Japanese / 日本語 | ja | 21 local translated routes |
| Korean / 한국어 | ko | 21 local translated routes |
| Ukrainian / українська | uk | 21 local translated routes |
| Russian / Русский | ru | 21 translated routes |
| Norwegian Bokmål / Norsk bokmål | nb | 21 translated routes |
| Turkish / Türkçe | tr | 21 translated routes |
| Simplified Chinese / 简体中文 | zh-CN | 21 translated routes |
| Indonesian / Bahasa Indonesia | id | 21 translated routes |
| Vietnamese / Tiếng Việt | vi | 21 translated routes |
| Arabic / العربية | ar | 21 translated routes, right-to-left |
| Hindi / हिन्दी | hi | 21 translated routes |
| Brazilian Portuguese / Português (Brasil) | pt-BR | 21 regional routes |
| Latin American Spanish / Español (Latinoamérica) | es-419 | 21 regional routes |

The registry includes all **24 official EU languages** plus Japanese, Korean, Ukrainian and the existing Traditional Chinese: 38 language and regional entries and 794 public content pages. The earlier 25-language phase contributed 525 pages; the new ten-edition expansion contributes 210. Portuguese retains its European reference and adds a separate Brazilian edition; Spanish adds a separate Latin American edition. [EU language list](https://european-union.europa.eu/principles-countries-history/languages_en), consulted 3 November 2026.

## Working terminology

| English concept | Estonian | Meaning to preserve in subsequent translations |
| --- | --- | --- |
| human intent | inimese tahe; kavatsus for a specific act | Persistent human wishes, values and purposes, or the intention of an individual action |
| human agency | inimese otsustusõigus; otsustusvabadus | The ability to decide and act; different from an AI agent |
| AI agent | AI-agent | A system acting for a person within a scope |
| proxy | esindaja | The role of representing someone, beyond a technical network proxy |
| delegated presence | delegeeritud kohalolu; esindaja kaudu osalemine | Participation through another actor, retaining the person's purpose and responsibility |
| mandate / authority | volitus | Bounded, revocable authority; a proposed task is not authorization |
| harness | tegevusraam | Rules, permissions, checks, tools and institutions around an agent |
| human handoff | otsustamise inimesele tagasi andmine | A real return of judgment, authorship and responsibility |
| etiquette | head tavad | Shared social practices, not a claim of fixed universal rules |
| disclosure | avalikustamine; AI osalusest teavitamine | Telling affected people who or what is acting |
| accountability | vastutus; kontrollitav vastutus | Actions remain attributable and open to challenge |
| social permeability | sotsiaalne läbitavus | How space permits encounters and interaction, distinct from footfall or ratings |
| chosen presence | valitud kohalolu | A person's choice to be bodily present |
| threshold | lävi | A spatial and permission boundary |

Maintain the distinction between a research proposition and a finding, between proposed and granted authority, and between a draft, delivery and response. Keep organization names, source titles, names, URLs, dates and numeric examples traceable. Localize surrounding explanation rather than silently translating quoted source text as if it were verbatim. Existing original-language parliamentary quotations remain labelled and dated.

## Maintaining translations

The frozen multilingual inventory has 1,475 strings in 13 scopes, plus 27 supplemental strings and six SVG labels per language. Preserve its order and SHA-256; the preparation script refuses to overwrite an existing inventory. Version source changes or add a reviewed supplemental delta before updating the indexed catalogs. The earlier Estonian extraction remains a separate baseline audit.

`npm run build` requires every requested language to be complete, with full scope lengths, protected identifiers, supplemental text, SVG labels and review notes. Only complete languages appear in the generated availability registry. Catalogs stay on the server except for the selected interactive scope. A native-language switch loads a fresh document with correct HTML language and metadata. Extend the locale registry and route inventory when adding languages or pages, then verify real pages and equivalent links.

Read the corrected voice guide and adapt its directness, warmth and practical questions naturally. Review agency, enduring intent, individual intentions, authority, physical presence, proxies, legal qualifications and source attribution. Do not invent local experiences or current political positions. Original parliamentary quotations remain labelled and dated. [Per-language and bounded cross-reviews](../../writing/localization/reviews/README.md) document their scope and limitations.

## Current multilingual verification

Observed 4 November 2026 in the isolated `codex/estonian-localization` worktree. [Structured verification record](verification-2026-11-04.json).

| Check | Result |
| --- | --- |
| Strict compilation | All 25 requested languages complete: 1,475 base values, 27 supplemental values, six SVG labels and editorial notes each; frozen source hashes agree |
| Production build and TypeScript | Passed; 589 generated static entries, including 584 public content pages |
| New-language browser audit | All 525 pages across 25 languages passed at 320, 390, 768, 1024 and 1440px; text/diagram bounds, canonical/social metadata, language alternatives, equivalent links and actual language switching checked |
| Interactive behavior | Six lab states per language preserve English scores/verdicts with translated copy; search and pagination expose all 101 directory records in the same order |
| Automated language accessibility | Four pages per language across the 25 new languages and Estonian: 104 scans, zero detected WCAG A/AA violations |
| Estonian follow-up | All 21 pages passed the expanded audit after translating one generic media descriptor and exempting unchanged original photographic credits; the existing detailed Estonian regression audit also passed |
| Sitemap and navigation | All 584 pages reachable; English/Chinese keyboard navigation and major-route accessibility passed |
| Civic data and smoke | 101 public transcript records, 20 selected verified quotations, 101 uncontacted records; six civic/rights routes and three local licensed images passed |
| Existing civic accessibility | Six routes at two viewport sizes, zero detected violations |
| Localized SVG assets | All 78 files parse as XML and their labels fit the SVG viewBox in browser checks |
| Full ESLint | Zero errors; four existing warnings (three SVG image elements and one unused collector variable) |
| Production dependencies | No vulnerabilities reported using the installed package lock in an isolated audit directory; no repository lockfile added |
| Visual samples | Bulgarian, German, Irish, Japanese, Korean and Maltese homepages inspected, including 320/390px mobile and 1440px desktop samples |

The 25 new-language audit passed before a final Estonian-only descriptor correction; the final rebuild and Estonian retest passed. New-language catalog text did not change during that correction. The checks report their actual scopes rather than implying every possible language pair or interaction state was exhaustively tested.

Optional local language identification sampled all 325 new-language scope catalogs. The local model could not identify Irish, Latvian, Lithuanian, Maltese or Slovenian under their constrained labels; those are recorded as unsupported, not failures. Its Danish/Norwegian ambiguity in the proposal scope prompted a full owner reread and wording corrections. Language identification is not a grammar or meaning score and is not the editorial acceptance gate.

Each new language has full owner read-back plus a second assistant's bounded source comparison. [Review notes](../../writing/localization/reviews/README.md) distinguish those scopes and corrections. These are assistant reviews, not native-speaker or independent human certification. Automated accessibility scans are bounded and do not establish complete conformance. No production deployment or correspondence occurred.

Publication preparation caught and corrected a platform-specific report path: every Linux language check passed, then saving to a macOS-only path failed. The audit now uses the operating system temporary directory and prints detailed failures. Localized metadata also avoids appending the site name twice. [Release PR #15](https://github.com/krishaamer/proxy-society/pull/15) tracks the subsequent checks and merge.

## Earlier Estonian-first verification

Historical phase result, observed on 4 November 2026 before the wider rollout, in the isolated `codex/estonian-localization` worktree based on `24d11bd`:

| Check | Result |
| --- | --- |
| Production build | Passed; 59 public content pages in the sitemap, including 21 Estonian routes |
| TypeScript, without incremental cache | Passed |
| Full ESLint | Zero errors; four existing warnings (three plain SVG image elements and one unused research-collector variable) |
| Civic source validation | Passed: 101 public transcript records, 20 selected verified quotations, 101 uncontacted records |
| Civic production smoke test | Passed: six language/rights routes, bounded initial directory, local licensed images and existing response headers |
| Civic automated accessibility | Passed: six routes at desktop and mobile sizes, zero detected WCAG A/AA violations |
| Existing navigation audit | Passed: all 59 sitemap pages resolve and are reachable, English/Chinese keyboard menus and major-route accessibility scans |
| Estonian audit | Passed: 21 pages at five viewport widths; catalogs, metadata, reciprocal language alternatives, same-page switches, diagram bounds, local links and no known untranslated interface text |
| Interactive Estonian lab | All six scenarios retain English scores and verdict states, with translated copy and zero detected accessibility violations |
| Planned languages | All 25 unavailable languages return 404 and stay out of the switcher |
| Browser errors | No page errors or hydration failures detected in the Estonian audit |

The navigation and smoke assertions were corrected to handle route groups, CSS-generated class names, native mobile-menu disclosures and completed client-side navigation. Accessibility checks use explicit browser contexts. The shared wordmark uses its visible text as its accessible name, and the scenario controls expose a labelled button group and pressed state.

The original dirty website checkout was left untouched. Production publication is outside this task. These results establish local behavior, not a production release or complete accessibility certification.
