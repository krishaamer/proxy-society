"""Maintenance helper: subset licensed Noto fonts for self-contained SVG labels.

Requires fontTools with WOFF2 support. Generated fonts and their coverage hashes
are committed; normal website builds do not need Python or fontTools.
"""
import hashlib
import json
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
directory = root / "public/fonts"
manifest_path = directory / "diagram-subsets.json"
manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
fonts = {"ar": "NotoSansArabic", "hi": "NotoSansDevanagari"}
keys = ["ENTRY", "NEGOTIATION", "PROXY", "MIXED ASSEMBLY / PLAN", "SHARED FIELD", "HOME / SELECTIVE ATTENTION"]
for locale in sys.argv[1:] or fonts:
    name = fonts[locale]
    assets = json.loads((root / f"app/localization/assets/{locale}.json").read_text())
    text = "\n".join(assets[key] for key in keys)
    font = instantiateVariableFont(TTFont(directory / f"{name}.woff2"), {"wght": 400}, inplace=True)
    options = subset.Options()
    options.layout_features = ["*"]
    options.hinting = False
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    font.flavor = "woff2"
    filename = f"{name}-diagrams.woff2"
    target = directory / filename
    font.save(target)
    manifest[locale] = {"file": filename, "textSha256": hashlib.sha256(text.encode()).hexdigest(), "fontSha256": hashlib.sha256(target.read_bytes()).hexdigest()}
    print(locale, target.stat().st_size, "bytes")
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n")
