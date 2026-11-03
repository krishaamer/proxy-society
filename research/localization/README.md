# Website languages

Status: **Estonian local review draft; wider languages prepared**. Updated 4 November 2026 (Asia/Tokyo). [Writing record and review copy](../../writing/localization/README.md).

## Coverage

| Language | Code | Website status |
| --- | --- | --- |
| English | en | Existing source, 21 routes |
| Estonian / Eesti | et | 21 local translated routes, including the existing civic page and rights notice |
| Traditional Chinese / 繁體中文 | zh-TW | Existing 17 routes; four articles link to the Chinese research overview |
| Bulgarian / български | bg | Planned |
| Croatian / hrvatski | hr | Planned |
| Czech / čeština | cs | Planned |
| Danish / dansk | da | Planned |
| Dutch / Nederlands | nl | Planned |
| Finnish / suomi | fi | Planned |
| French / français | fr | Planned |
| German / Deutsch | de | Planned |
| Greek / ελληνικά | el | Planned |
| Hungarian / magyar | hu | Planned |
| Irish / Gaeilge | ga | Planned |
| Italian / italiano | it | Planned |
| Latvian / latviešu | lv | Planned |
| Lithuanian / lietuvių | lt | Planned |
| Maltese / Malti | mt | Planned |
| Polish / polski | pl | Planned |
| Portuguese / português | pt | Planned; EU Portuguese as the initial reference, confirm variants when translating |
| Romanian / română | ro | Planned |
| Slovak / slovenčina | sk | Planned |
| Slovenian / slovenščina | sl | Planned |
| Spanish / español | es | Planned |
| Swedish / svenska | sv | Planned |
| Japanese / 日本語 | ja | Planned |
| Korean / 한국어 | ko | Planned |
| Ukrainian / українська | uk | Planned |

The registry includes all **24 official EU languages** plus Japanese, Korean, Ukrainian and the already existing Traditional Chinese: 28 entries, three active languages. The other 25 have no translated routes or switcher links yet. [EU language list](https://european-union.europa.eu/principles-countries-history/languages_en), consulted 3 November 2026.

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

## Adding a language

1. Refresh `scripts/extract-localization.mjs` output and review changes against the source revision. The current inventory is divided into 11 scopes; keep the interactive lab catalog small.
2. Add a complete locale catalog set, localized metadata, navigation and legal copy where appropriate. Read the corrected voice guide and adapt its directness, warmth and practical questions naturally to the language. Do not imitate English syntax or invent local experiences.
3. Extend `ActiveLocale`, HTML language, autonym, root layout/static locale params and locale-specific assets. Keep `localesForPath` accurate when some articles are unavailable. Add a local manifest and sitemap alternatives for actual routes only.
4. Review line breaking, font support, diagram text and screen-reader labels. Japanese and Korean require appropriate text wrapping and font checks; do not assume Latin uppercase styling transfers directly. Check translated civic material against the original evidence and date boundaries.
5. Add the locale to the browser and source-coverage audit. Test every translated route, mobile menu and all six lab scenarios. Obtain Kris's editorial review; record any language-specific review limits. Activate the language in the switcher only when its pages exist.

Routing references: [Next.js internationalization](https://nextjs.org/docs/app/guides/internationalization) and [route groups / multiple root layouts](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups), consulted 3 November 2026. Route groups allow language-correct HTML roots with unchanged public URLs.

## Local verification

Observed on 4 November 2026, in the isolated `codex/estonian-localization` worktree based on `24d11bd`:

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
