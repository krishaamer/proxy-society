# Script fonts

Noto Sans Arabic and Noto Sans Devanagari script subsets, retrieved from the official Google Fonts stylesheet on 5 November 2026. Both use the SIL Open Font License 1.1; the corresponding notices are kept here.

- [Noto Sans Arabic source and license](https://github.com/google/fonts/tree/main/ofl/notosansarabic)
- [Noto Sans Devanagari source and license](https://github.com/google/fonts/tree/main/ofl/notosansdevanagari)

The website serves these files locally. Visitors do not contact Google Fonts. Latin characters use the existing fallback fonts.

The `*-diagrams.woff2` files are static-weight subsets for the six proposal labels. `scripts/subset-script-diagram-fonts.py ar hi` regenerates them after a label change (requires fontTools with WOFF2 support). A coverage hash prevents normal builds from silently using a stale subset. The SVGs embed these small subsets so labels remain shaped correctly when displayed as images.
