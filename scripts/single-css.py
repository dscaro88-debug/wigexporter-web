#!/usr/bin/env python3
"""Collapse every per-page stylesheet link into one site.css request.

Runs after page generation (root pages + /es /de /fr). Idempotent.
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = "20261218-1"

CSS_FILES = "styles|homepage-layout|category-layout|product|content|customization|colour-packaging|design-system|site"
LINK_RE = re.compile(r'[ \t]*<link[^>]+rel="stylesheet"[^>]*>\s*\n?')

def process(path: Path) -> tuple[int, bool]:
    html = path.read_text(encoding="utf-8")
    # only touch pages that point at one of the site stylesheets
    links = [m.group(0) for m in LINK_RE.finditer(html) if re.search(CSS_FILES + r'\.css', m.group(0))]
    if not links:
        return 0, False
    is_root = path.parent == ROOT
    href = f"site.css?v={VERSION}" if is_root else f"/site.css?v={VERSION}"
    tag = f'  <link rel="stylesheet" href="{href}">\n'
    # replace the first stylesheet link with the single tag, drop the rest
    first = True
    def repl(m):
        nonlocal first
        if not re.search(CSS_FILES + r'\.css', m.group(0)):
            return m.group(0)
        if first:
            first = False
            return tag
        return ""
    out = LINK_RE.sub(repl, html)
    if out != html:
        path.write_text(out, encoding="utf-8")
        return len(links), True
    return len(links), False

def main() -> None:
    files = sorted(ROOT.glob("*.html"))
    for d in ("es", "de", "fr"):
        files += sorted((ROOT / d).glob("*.html"))
    n_pages = n_links_removed = 0
    for p in files:
        before, changed = process(p)
        if changed:
            n_pages += 1
            n_links_removed += max(0, before - 1)
    print(f"single-css: {n_pages} pages rewritten, {n_links_removed} duplicate stylesheet links removed")

if __name__ == "__main__":
    main()
