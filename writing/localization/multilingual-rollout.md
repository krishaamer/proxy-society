# Multilingual website translation

Status: **assistant translation and editorial record**. This preparation record predates publication; see the [deployment history](https://github.com/krishaamer/proxy-society/deployments). Prepared 4 November 2026 (Asia/Tokyo), following the Estonian-first phase. The user requested the other languages at high quality and explicitly authorized parallel language reviewers.

## Scope and provenance

The rollout adds the remaining 22 official EU languages plus Japanese, Korean and Ukrainian: **25 new languages, 21 content routes each**. English and Estonian already cover these 21 routes. The existing Traditional Chinese version covers 17; its four unavailable research articles continue to link explicitly to the Chinese research overview. Availability, canonical URLs and language alternatives reflect actual pages.

The semantic source is the English website at revision `717bb25`, which incorporates the earlier Estonian translation work based on main revision `24d11bd`. Each new language has 1,475 ordered base strings across 13 scopes, 27 supplemental strings discovered by rendered-page comparison, and six diagram labels. The frozen base inventory SHA-256 is `0c9764a3d490c61ecc2650fa8cdee9cba8fa78aff01063cf4b1c79791ec814d2`; the supplemental inventory SHA-256 is `d65b6547b6291e8cf786b045dd35ea28a919fdac240ee8a7843dc7154758007b`. Both are checked during compilation.

The corrected Kris Haamer voice guide remains the writing reference. The translation aims for direct, warm, curious, humane and practical language, with clear questions about people and systems. It preserves the source's proposals and uncertainty, and adds no invented experiences or local claims. The guide itself is not copied into this public repository. See the [Estonian phase record](README.md) for its provenance and hash.

Canonical translated text lives in:

- `app/localization/drafts/CODE.json`: the 13 indexed source scopes, in frozen source order.
- `app/localization/supplemental/CODE.json`: the 27 indexed additional strings, principally quotation-context limitations.
- `app/localization/assets/CODE.json`: six short SVG labels.
- `app/localization/catalogs/CODE.json`: generated source-key catalogs used by the server.

The rendered [reading copies](copy/README.md) are derivatives for editorial review. They include all 21 content routes, all 101 public directory records and all six interactive lab states. Edit the catalogs and regenerate the copies rather than treating a reading copy as an independent version.

## Meaning and editorial review

Each language received an assistant translation and editorial read-back. Every new language also received a second assistant’s bounded source comparison, with emphasis on the homepage, legal notice, evidence caveats and core architectural concepts. The scope varies by language and is recorded explicitly. The per-language notes and bounded cross-review records are in [reviews](reviews/README.md). These are model-assisted reviews, not native-speaker or independent human certification.

The review process corrected substantive distinctions, including:

- **Design for representative machines:** the research concerns how machines act and interact for people. Several translations initially suggested only human interaction with machines.
- **Agency, intent and authority:** lasting human purposes remain distinct from a particular intention, the ability to decide and act, an AI agent, and bounded permission.
- **Physical presence:** Japanese distinguishes bodily being there from participation through a proxy. The source's central architectural question retains that difference.
- **Attribution:** Finnish wording was corrected from statements directed at people to statements attributable to their speaker. Context does not establish an individual's current vote or policy position.
- **Controller roles:** Korean explicitly identifies the association as the data controller, rather than a privacy officer. Other reviewed controller terms retain their legal role.
- **Authorship and disclosure:** French preserves being the author, rather than creation in general; Portuguese distinguishes identity from disclosure of the agent's involvement.
- **Legal qualifications:** proportionality and attribution apply to summaries as well as quotations; an applicable legal condition is not merely a useful condition. The civic purpose is documentation of public affairs, not documentation of citizens generally.
- **Explicit prohibitions:** the GDPR case preserves what a person does not want the agent to do, including deletion without separate authorization. Literal negative-intent phrasing was clarified where it suggested bad intentions or misplaced survival of the prohibition.
- **Publications and examples:** central propositions are distinguished from doctoral dissertations and the earlier MA; active film screening remains distinct from merely watching, and diverse agents are not reduced to a greater number of agents.

Original source quotations remain Estonian and retain language labels. Names, publication titles, source URLs, dates, identifiers, system return codes and numerical behavior remain traceable. Original-language bibliography headings have language annotations. Translated explanations retain attribution, truncation and historical/current limitations.

## Rendering and language selection

The shared English structure renders through per-language catalogs. Interactive components receive their own selected catalog; the full language collection stays on the server. Civic copy is translated before interpolation, so compound labels and accessible names use the same language as visible controls.

The language chooser is a native disclosure containing ordinary links. A language change starts a fresh document with its own HTML language and metadata. Page-equivalent links preserve the current content route. Languages are selectable only after complete prose, supplemental text, SVG labels and editorial notes are present.

Translated text can be longer than English. Grid children can shrink, long words wrap, diagram labels fit defined widths, and Japanese/Korean use appropriate font fallbacks and spacing. Native-language headings were visually inspected; a text-range check was added after a hidden-overflow rule concealed mobile clipping from a simple document-width check.

## Evidence boundaries

This task translates the existing source. It does not refresh legislation or individual representatives' positions. The hen tracker retains the **23 October quotation snapshot** and **28 October legislative panel**. A translation date or sitemap modification date does not become a new factual check. Public statements, committee actions, recorded votes, unsent drafts, confirmed delivery and responses remain separate facts. Translation preparation sent no correspondence and did not deploy production. Later publication is recorded in the deployment history.

## Validation

Final release checks and language coverage are recorded in the [language and verification index](../../research/localization/README.md). Browser checks cover all translated content routes, five viewport widths, text clipping, metadata, equivalent-language navigation, inline and external SVG bounds, all six interactive scenarios and civic directory search/pagination through all 101 records. Automated accessibility scans check the homepage, research hub, civic page and rights notice in each new language. These are bounded automated checks, not a complete accessibility certification.

An optional on-device language identifier is an additional mix-up check. It is not a grammar, meaning or translation-quality score; unsupported languages are recorded separately, and the Danish/Norwegian ambiguity prompted a manual wording review. Its scope follows the local framework and [Apple's documented language API](https://developer.apple.com/documentation/naturallanguage/nllanguage). Per-language editorial evidence remains primary.

## Reproduce and extend

```sh
npm install
npm run build
npm run test:research
npm run test:smoke
npx playwright install chromium
npm run test:localization
npm run test:a11y
npm run test:navigation
LOCALIZATION_REVIEW_DIR=writing/localization/copy npm run test:languages
npm run lint
```

Set `PLAYWRIGHT_CHANNEL=chrome` when using a local Chrome installation instead of the Playwright Chromium bundle. The optional Swift language identifier is macOS-only and is not required by CI.

Preserve the frozen ordered inventory when working on existing drafts. When English source changes, version the source inventory or add a reviewed supplemental delta, update every affected language, compile, and run the rendered checks. A copied English paragraph is not a completed translation. Proposed new languages must remain unavailable until their complete pages exist.
