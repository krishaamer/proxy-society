# Independent cross-review: locale group C

Reviewed 17 November 2026: ar, hi, id, ja, ko, ru, sv, tr, uk, vi, zh-CN and zh-TW, in both `2026-11-17-coverage-localization` and `2026-11-17-localization` (24 files, 372 strings). This report records a separate review after translation/self-review. No translation JSON was edited.

## Findings: clarify the duration of the first-reading debate

The latest coverage English compresses the chronology as “overnight first-reading debate.” The project’s `2026-11-16-first-reading-localization/en.json`, `firstReadingTiming`, is more precise: the sitting of 11 November continued overnight, while the debate itself took place on 12 November, 06:11–06:58 Estonian time. Several translations can instead mean that the debate itself lasted all night. They correctly put the TV3 report before the debate, but the duration implication should be removed by attaching the overnight description to the sitting.

The following are recommended meaning corrections to `coverageTv3Body`. Suggested text replaces the chronology sentence(s), retaining the existing opening sentence about the two reported positions.

| Locale | Current wording and finding | Suggested chronology wording |
| --- | --- | --- |
| hi | `रात भर चली बहस` says the debate ran all night. | `यह रिपोर्ट 11 नवंबर को प्रकाशित हुई थी। 970 SE के पहले वाचन की बहस अगले दिन, 12 नवंबर की सुबह, रात भर जारी रहे सत्र में हुई।` |
| ja | `夜通し行われた…第1読会の審議` describes the deliberation itself as all-night. | `この記事の公開日は11月11日です。970 SEの第1読会の審議は、夜通し続いた本会議で翌12日早朝に行われました。` |
| ko | `밤새 이어진…제1독회 토론` describes the debate itself as continuing all night. | `이 보도는 11월 11일에 게시됐으며, 밤새 이어진 회의에서 12일 이른 아침 진행된 970 SE 제1독회 토론보다 앞선 것입니다.` |
| tr | `gece boyunca süren birinci görüşme tartışması` explicitly says the first-reading debate lasted throughout the night. | `Bu haber 11 Kasım’da yayımlandı. 970 SE’nin birinci görüşmesi, gece boyunca devam eden oturumda 12 Kasım sabahı yapıldı.` |
| vi | `cuộc tranh luận qua đêm` can imply a debate that continued overnight. Refer to the overnight sitting instead. | `Bài được đăng ngày 11 tháng 11. Cuộc tranh luận trong vòng xem xét đầu tiên của dự luật 970 SE diễn ra sáng sớm ngày 12 tháng 11, trong phiên họp kéo dài qua đêm.` |
| zh-CN | `通宵进行的一读辩论` explicitly describes an all-night first-reading debate. | `这篇报道发表于 11 月 11 日，早于 970 SE 的一读辩论。该辩论在延续至 12 日清晨的议会会议中进行。` |
| zh-TW | `徹夜進行的一讀辯論` explicitly describes an all-night first-reading debate. | `這篇報導發布於 11 月 11 日，早於 970 SE 的一讀辯論。該辯論在延續至 12 日清晨的國會會議中進行。` |

Two further chronology refinements are optional rather than clear errors:

- **ar — `coverageTv3Body`:** `التي امتدت خلال الليل` can be read as the debate extending through the night. Safer: `نُشر هذا التقرير في 11 نوفمبر، قبل مناقشة القراءة الأولى لمشروع القانون 970 SE التي جرت صباح 12 نوفمبر ضمن جلسة استمرت طوال الليل.`
- **id — `coverageTv3Body`:** `yang berlangsung hingga dini hari` describes a debate lasting until the early hours. The actual 06:11 start is more precisely described as morning in the overnight sitting. Safer: `Laporan ini diterbitkan pada 11 November, sebelum debat pembacaan pertama 970 SE yang digelar pada pagi 12 November dalam sidang yang berlanjut semalaman.`

The suggested chronology text makes the established 12 November timing explicit. It does not change the TV3 source publication date or attribute later events to the earlier news report. The English source phrase also warrants clarification before reuse to avoid reintroducing this ambiguity.

## Minor language refinements

These do not change the legal or factual assessment:

- **id — `coverageProducersBody`:** `pembaruan kemajuan secara berkala kepada publik` is understandable but reads as a literal construction. `informasi perkembangan secara berkala kepada publik` is smoother for regular public progress updates.
- **sv — `coverageLimit`:** replace `Utannonserade åtaganden` with `Offentliggjorda åtaganden` for publicly announced commitments; the former sounds like advertised offers or vacancies in this context.
- **uk — `coverageNahtamatudBody`:** `Це аргументи, які заявляє сама організація.` is understandable, but `Це аргументи, які наводить сама організація.` uses the normal collocation for presenting arguments and retains clear attribution.

## Checks with no material findings

- **All 12 locales — reply JSON:** membership and reply checks are dated 17 November 2026; sent-copy verification remains 5 November 2026; the published count is eleven; publication practices are updated 17 November 2026. Earlier quotation review dates remain their own dates. Comparison with 15 November shows changes confined to `snapshot`, `repliesIntro`, `publicationScope` and `publicationUpdated`.
- **All 12 locales — procedural status:** completion of the first reading is distinct from adoption. The official record remains at the second-reading stage, with amendments due 26 November 2026 at 17:15 Estonian time. No translation states that the Estonian cage ban has become law.
- **All 12 locales — attribution:** NGO arguments remain attributed; the EPKK report remains a report of signed producer commitments. The 2035 target is voluntary and future-facing, not a completed transition. The review does not claim a verified newer company response.
- **All 12 locales — EU background:** Commission plans and Loomus’s response remain historical EU-policy background, separate from Estonian law and from a new response to the first reading.
- **ru — both JSON files:** no material findings; the night-time wording does not assert an all-night debate.
- **sv — both JSON files:** no material findings beyond the optional wording refinement above.
- **uk — both JSON files:** no material findings beyond the optional wording refinement above.
- **ar, hi, id, ja, ko, tr, vi, zh-CN, zh-TW — other fields:** no additional material findings beyond the duration/chronology wording and optional refinements listed above.
- Structural checks passed for all 24 files: valid JSON, exact English key order, no duplicate keys, nonempty strings, preserved names/bill identifiers, and checked dates, years and deadline values. Numeric month notation and translated number words were accounted for.

Recommended action: resolve the seven duration formulations and consider the optional refinements, then recheck those changed fields. No legal-status, attribution, reply-count or date-split correction is needed.
