# Website update: verified outreach and language selector

The Chickens case and project index now show **101 letters sent / 2026-11-05**. The directory records a verified contact date for every current member and keeps replies separate. Toomas Järveoja replaces Maris Lauri in the current list; the historical speech audit remains intact. All 20 reviewed personal quotations and the other 100 members' research records are unchanged.

[Outreach provenance](outreach-2026-11-05.md) · [Public contact snapshot](outreach-2026-11-05.json) · [Writing and translation record](../../writing/chickens-no-cages/2026-11-05-status.md) · [Validation results](website-update-2026-11-05-verification.json)

The language selector uses a decorative SVG chevron aligned with the complete label. The chevron rotates with the native disclosure's open state and is hidden from assistive technology. The current language and menu options use the same sentence-case native names; Japanese, Korean and Chinese conventions are preserved. Navigation remains ordinary links and does not require client JavaScript.

## Validation

- Production build and TypeScript passed, generating all 589 build entries.
- All 84 local home, project-index and Chickens pages returned HTTP 200 across all 28 languages. Every new civic field appeared in its language; no new English status fallback was found.
- Every relevant page has the two expected decorative, aria-hidden chevrons, one for each responsive navigation variant. Native labels retain their consistent casing.
- In the desktop browser, the arrow's center aligns with the summary's center. It reverses on opening, the menu stays inside the viewport, Enter toggles it, and selecting French retains the current Chickens route.
- Member search and the dated sent state were checked in the browser. Membership facts are displayed as records rather than attributed personal quotations. The sourced-statement counter excludes the new membership-only record.
- The pure data audit checks the 101 current identities against the verified sending snapshot, all contact dates, unchanged response state and historical quotation provenance.
- Browser interaction was checked on desktop. Phone interaction was not independently verified in this environment; no phone-specific test is claimed.

The update uses a dated nine-field translation layer without modifying the frozen earlier translation inventory. Twenty-five new-language versions received parallel AI-assisted two-pass review; English, Estonian and Traditional Chinese were reviewed in the main task, followed by a comparison of the proposed-date and transition-exception fields across all languages. The Irish and Maltese versions have lower confidence for fine stylistic idiom; no independent native-speaker certification is claimed.

Technical terminology was checked against public [EU multilingual material](https://data.consilium.europa.eu/doc/document/ST-12393-2023-ADD-1/ro/pdf), the [Bulgarian](https://eur-lex.europa.eu/legal-content/BG/TXT/?uri=CELEX%3A01999L0074-20030605) and [Greek](https://eur-lex.europa.eu/legal-content/EL/TXT/?uri=CELEX%3A31999L0074) versions of Directive 1999/74, [Japanese agriculture guidance](https://www.maff.go.jp/j/chikusan/sinko/attach/pdf/230726-50.pdf) and [Korean livestock guidance](https://www.nias.go.kr/front/qaBoardView.do?attribute=&boardSeqNum=596&cmCode=M120927150306083&columnName=&currPage=7&searchStr=).

Publication is recorded separately in the repository's [deployment history](https://github.com/krishaamer/proxy-society/deployments). Local validation alone is not a production receipt.
