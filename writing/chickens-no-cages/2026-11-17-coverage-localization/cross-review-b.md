# Independent cross-review — group B

Date: 17 November 2026.

Reviewed all 372 strings in the 24 group B JSON files against the current English sources in `2026-11-17-coverage-localization` and `2026-11-17-localization`. Translation JSON was not edited.

## Findings and suggested corrections

### nb — `coverageOfficialBody` — minor source-status precision

Current phrase: `oppgir fasen fram mot andre behandling`.

The English source lists the second-reading stage. “Fram mot” describes a phase leading toward the second reading and introduces an interpretation absent from the source. Preserve the record's stage label directly; this still makes no claim that the second reading has concluded.

Suggested complete field:

> Riigikogus rapport fra 12. november bekrefter avslutningen. I saksoversikten for lovforslaget, kontrollert 17. november, er andre behandling oppført som stadium, med frist for endringsforslag 26. november 2026 kl. 17:15 estisk tid.

### fi — `coverageProducersBody` — optional fluency polish

Current phrase: `ja säännölliset julkiset tiedot edistymisestä`.

The meaning is recoverable, but the noun phrase is less natural than a description of regular public reporting. Suggested replacement for that phrase only:

> ja säännöllinen julkinen raportointi edistymisestä

This preserves the declaration's commitment and does not assert that progress reports or the transition have already been completed.

## Locale outcomes

| Locale | Outcome |
| --- | --- |
| bg | No material findings. |
| cs | No material findings. |
| da | No material findings. |
| fi | No material semantic findings; optional fluency polish above. |
| hr | No material findings. |
| hu | No material findings. |
| lt | No material findings. |
| lv | No material findings. |
| nb | Minor source-status precision correction recommended above. |
| pl | No material findings. |
| sk | No material findings. |
| sl | No material findings. |

## Checks completed

- All 24 JSON files parse, preserve the English keys and order, and contain nonempty strings. Per-field numeric values and proper names are intact. Finnish `17.15` is an equivalent local rendering of `17:15`; Hungarian year-first dates retain the same dates.
- Membership and replies are checked on 17 November 2026; Sent copies remain verified on 5 November 2026. The published count is eleven replies, and publication-practice dates are 17 November 2026.
- First-reading completion remains a procedural status, without a claim of adoption. The official report remains dated 12 November; TV3's 11 November report explicitly precedes the overnight debate. The amendment deadline remains 26 November 2026 at 17:15 Estonian time.
- NGO arguments and producer statements remain attributed. Announced voluntary commitments and the 2035 target are distinct from completed changes. Earlier company statements and EU-policy material remain background, without a claimed newer company response.
- The publication-policy distinctions, exclusions and original Estonian-text description are preserved. No incorrect dates, reply counts, attribution, adoption claim or completed-transition claim were identified.
