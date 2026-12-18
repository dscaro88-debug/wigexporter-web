#!/usr/bin/env python3
"""Apply a native-language overlay to the generated /es /de /fr pages.

Why this exists
---------------
The locale pages are produced by two different passes:
  1. generate-content.mjs / generate-products.mjs  -> translated data (JSON per locale)
  2. localize_pages.py                             -> dictionary pass over hand-written pages

Both cover prose well, but the shared *component layer* (CTA band, trade-terms
strip, spec badges, FAQ chrome) is hardcoded in English inside the templates, so
every foreign page ends up with English buttons in the middle of native copy.
That is what makes the site read as "assembled" rather than written.

This pass runs last, after every generator, and rewrites text nodes and a small
set of attributes. It matches longest-key-first *inside* each text node, so a
paragraph that concatenates several glossary sentences is still fully converted.
It is idempotent: the English source no longer exists after the first run.

Usage:
  python3 scripts/apply-i18n-overlay.py            # apply + report
  python3 scripts/apply-i18n-overlay.py --dry-run  # report only
"""
from __future__ import annotations

import html as htmllib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N_DIR = Path(__file__).resolve().parent / "i18n"
LOCALES = ("es", "de", "fr")

SCRIPT_RE = re.compile(r"(?is)<(script|style|noscript)\b.*?</\1>")
TEXT_NODE_RE = re.compile(r"(?<=>)([^<>]+)(?=<)")
ATTR_RE = re.compile(r'(?P<attr>\b(?:title|alt|aria-label|content)=")(?P<val>[^"]*)(?P<end>")')


def load_glossary() -> dict[str, dict[str, str]]:
    out: dict[str, dict[str, str]] = {}
    for f in sorted(I18N_DIR.glob("*.json")):
        data = json.loads(f.read_text(encoding="utf-8"))
        for key, val in data.items():
            if key.startswith("_") or not isinstance(val, dict):
                continue
            out[key] = val
    return out


def build_index(glossary: dict[str, dict[str, str]], lang: str) -> list[tuple[str, str]]:
    """Longest key first so that a short key cannot pre-empt a longer sentence."""
    pairs = [(k, v[lang]) for k, v in glossary.items() if v.get(lang)]
    pairs.sort(key=lambda kv: len(kv[0]), reverse=True)
    return pairs


def convert(text: str, index: list[tuple[str, str]]) -> tuple[str, int]:
    """Convert one text node or attribute value. Entities are normalised first."""
    decoded = htmllib.unescape(text)
    hits = 0
    for en, native in index:
        if en in decoded:
            decoded = decoded.replace(en, native)
            hits += 1
    if not hits:
        return text, 0
    # 保持原有实体风格：只重新转义 & 和尖括号，避免破坏页面结构
    return decoded.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"), hits


def apply_to_file(path: Path, index: list[tuple[str, str]], dry: bool) -> int:
    original = path.read_text(encoding="utf-8")

    protected: list[str] = []

    def stash(m: re.Match) -> str:
        protected.append(m.group(0))
        return f"\x00{len(protected) - 1}\x00"

    body = SCRIPT_RE.sub(stash, original)
    hits = 0

    def do_text(m: re.Match) -> str:
        nonlocal hits
        new, n = convert(m.group(1), index)
        hits += n
        return new

    body = TEXT_NODE_RE.sub(do_text, body)

    def do_attr(m: re.Match) -> str:
        nonlocal hits
        new, n = convert(m.group("val"), index)
        hits += n
        return m.group("attr") + new + m.group("end")

    body = ATTR_RE.sub(do_attr, body)

    if hits and not dry:
        def restore(m: re.Match) -> str:
            return protected[int(m.group(1))]

        body = re.sub(r"\x00(\d+)\x00", restore, body)
        path.write_text(body, encoding="utf-8")

    return hits


def main() -> None:
    dry = "--dry-run" in sys.argv
    glossary = load_glossary()
    print(f"glossary entries: {len(glossary)}")

    grand = 0
    for lang in LOCALES:
        d = ROOT / lang
        if not d.is_dir():
            print(f"  {lang}: missing directory, skipped")
            continue
        index = build_index(glossary, lang)
        files = sorted(d.glob("*.html"))
        total = touched = 0
        for f in files:
            n = apply_to_file(f, index, dry)
            if n:
                touched += 1
                total += n
        grand += total
        print(f"  {lang}: {touched}/{len(files)} files, {total} conversions")

    print(f"{'DRY RUN — ' if dry else ''}total: {grand}")


if __name__ == "__main__":
    main()
