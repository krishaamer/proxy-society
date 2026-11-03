# Estonian website translation and wider language preparation

Status: **local review draft; not deployed**. Begun 3 November, checked 4 November 2026 (Asia/Tokyo). User scope: “Estonian first; prepare the rest.”

[Rendered Estonian copy](estonian-copy.md) · [Language plan and terminology](../../research/localization/README.md) · [Source string inventory](source-strings.json) · [Original route hashes](source-route-hashes.json)

**Follow-on:** [25-language translation record](multilingual-rollout.md) · [Reading copies](copy/README.md). This page retains the Estonian-first phase history.

## Source and voice

The English website at revision `24d11bd5320bc9fa6387a76e022fc6d71f9f9f87` is the translation source. The 11 published project cases, four research articles, overview, research index, contact page, VARI and existing Estonian rights notice give 21 Estonian page routes. Existing Traditional Chinese copy remains in use. Unpublished work in another checkout, including its additional project and design-system work, is outside this version.

The corrected `kris-haamer-voice-guide.md` was consulted, SHA-256 `9d55b7fa9017ecf823cd51510cd322083f3b1da62267e89a038e0b1a3a3bcc79`. Its private contents are not copied into this public repository. Applied principles: direct, warm, curious and humane language; practical questions about people before abstract systems; plain verbs; no invented experiences; no consultant slogans or imposed “not just X, but Y” formulas. The translation is an assistant-written draft for Kris's review, not a record of his historical writing.

“Human intent” uses **inimese tahe** for lasting wishes, values and purposes, and **kavatsus** for a particular intended action. “Agent” remains **agent** for the AI system; **esindaja** describes the role of acting for someone. “Authority/mandate” is **volitus**, a bounded permission rather than a general recommendation. See the terminology record for the rest.

## Rendered copy and scope

Canonical Estonian text lives in `app/localization/et/*.json`, localized page metadata and the existing `app/chicken-locales.ts` / civic components. The readable copy is generated from the built pages for review; edit the source catalogs or components and regenerate it rather than editing that derivative alone.

The English layouts and source data are shared. The scoped catalogs translate composed text nodes, accessible labels and internal links, while preserving markup, handlers, identifiers, proper names, original publication titles, citations and numeric behavior. Client-side interaction imports only its own small catalog. Long diagrams have translated descriptions and explicit text-width budgets. The three proposal SVGs have Estonian assets under `public/proposal/et/`.

App Router route groups provide separate root HTML language declarations without changing existing English or Chinese URLs. Estonian is statically generated at `/et`. Canonical URLs, reciprocal language alternatives, sitemap entries, skip links, menus and the Estonian manifest use real translated routes. Article switches to Chinese remain explicitly labelled as a research overview because the Chinese articles do not exist. A change between root language layouts performs a full navigation.

The wider language registry is preparation only. It does not serve English as a supposed Finnish, Japanese or other translation. Future locale work must include complete catalogs, appropriate metadata and typography, local language review, the same coverage checks and actual route activation before advertising a language.

## Evidence boundaries

This work translates the existing site. It does not refresh legislation, quotations or correspondence state. The hen tracker retains its explicitly dated **28 October legislative panel** and **23 October quotation research**; dates inside those records do not become 4 November checks. The 101-member source validation, 20 selected verified quotations and zero-contact baseline remain distinct. No emails were sent, drafts put into Gmail, or production changes made by this localization task.

Research propositions remain proposals and questions. Numeric examples, cited titles, source links and system return codes retain their original meaning. ALLOW / ASK / DENY are explained in Estonian without changing the system tokens.

## Reproduce

```sh
npm install
npm run build
npm run test:research
npm run test:smoke
npx playwright install chromium
npm run test:a11y
npm run test:navigation
LOCALIZATION_REVIEW_DIR=writing/localization npm run test:localization
npm run lint
```

For an existing local Chrome installation, set `PLAYWRIGHT_CHANNEL=chrome` for browser checks. CI uses Playwright Chromium. The localization audit checks catalog coverage, all 21 pages, HTML/content language, metadata and equivalent-page switches, five viewport widths (320, 390, 768, 1024, 1440), diagram bounds, untranslated known text, all six interactive lab scenarios against English behavior, keyboard navigation and automated WCAG A/AA rules. Automated scans are bounded checks; they do not establish complete accessibility conformance or native-language editorial approval.

Verification results are recorded in the research index. No deployment is implied by a local build, test, preview or commit.
