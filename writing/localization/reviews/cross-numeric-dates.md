# Bounded numeric/date assistant cross-review

Date: 2026-11-04. Result: **no actual date, numeric-value or legal-citation mismatch found in the supplied comparison**. No catalogs were altered. This is an assistant source-to-translation check, not native/human certification, a complete prose review or fresh verification of the dated underlying events.

Input: `/private/tmp/proxy-numeric-translation-comparison.json`, compared with the frozen `writing/localization/multilingual-source.json` and current drafts. Of 268 report rows, 80 MT missing-scope rows were excluded as instructed and 57 were numeric-order-only differences. The remaining 131 rows comprise FI 28, JA 57, KO 45 and SV 1. All were read in source/target context.

**Dates:** all 92 FI/JA/KO rows containing changed date notation, across 32 source locations, preserve exact day/month/year tuples. The mechanical check parsed named English months, Estonian `oktoobri/oktoobril`, Finnish day.month.year and Japanese/Korean year-month-day notation; omitted years/days remain omitted. In particular:

| Source values | Verified target values / locations |
| --- | --- |
| 23 October 2026 versus 28 September 2026 | FI 23.10.2026 / 28.9.2026; JA/KO 2026-10-23 / 2026-09-28; civic[4] |
| 17 June 2026 | Month 6, not 10; civic[19], projects[71] |
| 23 September, 10 September, 29 September 2026 | Month 9; projects[55], projects[84], contact[17] (where date notation was flagged) |
| April 2026; October 2026 | Months 4 and 10 without inventing a calendar day; JA/KO projects[70,73,75]. The “1” in first reading in projects[70] is an ordinal, not April 1. |
| 1 January 2027; 1 January 2035 | Both month 1 and day 1 retained, with the two different years unchanged; civic[234] |
| Other October dates | Day values 1, 19, 21, 22, 23, 26 and 28 retained as appropriate. Legislative-check date 28 October remains distinct from quotation-research date 23 October. civic[218] retains the scheduled 26 October **11:10** time and its non-completion caveat. |

The 32 checked source locations are civic[4,19,63,122,151,195,197,199,200,215,218,222,234,236,237,238,239,240], projects[55,70,71,73,75,84,173,175,177,178,182,184,185] and contact[17]. Duplicate civic/projects text was checked in both locations. The 57 ordering-only rows were also inspected: day/year movement and named-month placement do not change their dates, bill IDs or the 30-second/20-minute comparison.

**Other numerical presentation:** the remaining 38 JA/KO non-date rows use digits for source number words or ordinals: eleven systems, two bills, first/second readings, eighteen/seventeen MPs, four producers, three photographs/films/states, six principles/norms, five levels, nearly one mile, annual/one-month intervals and per-hour units. Values and the “almost/less than one mile” qualification are preserved. These are word-to-digit choices, not added facts.

**Swedish citation:** civic[128] uses `artikel 6.1 f` for Article 6(1)(f), and `Artikel 9.2 e` for Article 9(2)(e). The dots separate article/paragraph numbering; they are not decimal-value changes. Article 9, Article 85 and Estonian section `4 §` also retain their source numbers and conditional scope.

Reproducible date parser used locally: `/private/tmp/proxy-date-value-check.py`. It reports 92 changed date rows / 32 source locations with identical day-month-year tuples. The prose/ordinal and citation cases were checked separately by direct comparison.

Snapshot hashes:
- `/private/tmp/proxy-numeric-translation-comparison.json`: `0230a0343f3348cc3ff8ff4a468dcfe743f3b24b0c5bd0620ac7c98dd57ced44`
- `/private/tmp/proxy-society-estonian-20261103/writing/localization/multilingual-source.json`: `0c9764a3d490c61ecc2650fa8cdee9cba8fa78aff01063cf4b1c79791ec814d2`
- `/private/tmp/proxy-society-estonian-20261103/app/localization/drafts/fi.json`: `9aa3444624bf59a1553ab2fa46bf5e778cb0c746ed503ffe6b836d3c0003bc93`
- `/private/tmp/proxy-society-estonian-20261103/app/localization/drafts/ja.json`: `900cbc3cc6087e1c447f7cba27fe4de358d47e52949468116101c989d1b98c06`
- `/private/tmp/proxy-society-estonian-20261103/app/localization/drafts/ko.json`: `ac7fa1ebdc891e033b4322f2580e1d3fd2f2876bbaafe878adf32b856570665c`
- `/private/tmp/proxy-society-estonian-20261103/app/localization/drafts/sv.json`: `10db13df867bffc54d36bc4c55cac34046f1af9af454baaa65a1c0f89e19e587`
