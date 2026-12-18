#!/usr/bin/env python3
"""Write native FAQ copy into content/{lang}/products.json.

Why at source
-------------
The FAQ block is rendered twice per product page: once as visible <details>
markup and once as FAQPage JSON-LD. Patching the rendered HTML would leave the
structured data in English, which is worse than leaving both alone. So the
translation is written into the product data and the pages are regenerated.

Only the `faqs` field is touched. Everything else already translated in
content/{lang}/products.json is preserved as found.

Matching
--------
Answers are keyed by the first 8 hex characters of md5(English text), so a
translation can never silently attach to the wrong sentence. Questions use
pattern rules for the templated families plus an explicit dictionary.

Usage:
  python3 scripts/localize-faq.py                # all locales with a faq file
  python3 scripts/localize-faq.py fr             # one locale
  python3 scripts/localize-faq.py fr --report    # show coverage only
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
I18N = Path(__file__).resolve().parent / "i18n"
CONTENT = ROOT / "content"


def hid(text: str) -> str:
    return hashlib.md5(text.encode("utf-8")).hexdigest()[:8]


def load_en() -> dict[str, dict]:
    data = json.loads((CONTENT / "products.json").read_text(encoding="utf-8"))
    items = data if isinstance(data, list) else data.get("products", [])
    return {p.get("slug"): p for p in items}


# 句式规则：模板只需译一次，避免为 30 多个型号逐条维护
QUESTION_RULES = {
    "fr": [
        (r"^Is (.+) available for immediate wholesale order\?$",
         r"Le \1 est-il disponible pour une commande en gros immédiate ?"),
        (r"^Can I order a sample of Human Hair Topper (.+)\?$",
         r"Puis-je commander un échantillon du Human Hair Topper \1 ?"),
        (r"^Can I order a sample of Lace Wig (.+)\?$",
         r"Puis-je commander un échantillon de la Lace Wig \1 ?"),
    ],
    "de": [
        (r"^Is (.+) available for immediate wholesale order\?$",
         r"Ist \1 sofort für Großhandelsbestellungen verfügbar?"),
        (r"^Can I order a sample of Human Hair Topper (.+)\?$",
         r"Kann ich ein Muster des Human Hair Topper \1 bestellen?"),
        (r"^Can I order a sample of Lace Wig (.+)\?$",
         r"Kann ich ein Muster der Lace Wig \1 bestellen?"),
    ],
    "es": [
        (r"^Is (.+) available for immediate wholesale order\?$",
         r"¿Está \1 disponible para pedido mayorista inmediato?"),
        (r"^Can I order a sample of Human Hair Topper (.+)\?$",
         r"¿Puedo pedir una muestra del Human Hair Topper \1?"),
        (r"^Can I order a sample of Lace Wig (.+)\?$",
         r"¿Puedo pedir una muestra de la Lace Wig \1?"),
    ],
}


def translate_question(q: str, lang: str, dict_q: dict[str, str]) -> str | None:
    if q in dict_q:
        return dict_q[q]
    for pattern, repl in QUESTION_RULES.get(lang, []):
        m = re.match(pattern, q)
        if m:
            return re.sub(pattern, repl, q)
    return None


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    report_only = "--report" in sys.argv
    locales = args or ["fr", "de", "es"]

    en = load_en()
    print(f"EN products: {len(en)}")

    for lang in locales:
        f_ans = I18N / f"faq-{lang}.json"
        f_q = I18N / f"faqq-{lang}.json"
        if not f_ans.exists():
            print(f"  {lang}: no faq-{lang}.json, skipped")
            continue

        ans = json.loads(f_ans.read_text(encoding="utf-8"))
        ans = {k: v for k, v in ans.items() if not k.startswith("_")}
        qmap = {}
        if f_q.exists():
            raw = json.loads(f_q.read_text(encoding="utf-8"))
            qmap = {k: v for k, v in raw.items() if not k.startswith("_")}

        path = CONTENT / lang / "products.json"
        data = json.loads(path.read_text(encoding="utf-8"))
        items = data if isinstance(data, list) else data.get("products", [])

        miss_a = miss_q = done_a = done_q = 0
        for p in items:
            src = en.get(p.get("slug"))
            if not src:
                continue
            out = []
            for pair in (src.get("faqs") or []):
                if not (isinstance(pair, (list, tuple)) and len(pair) == 2):
                    continue
                q, a = pair
                new_q = translate_question(q, lang, qmap)
                if new_q is None:
                    miss_q += 1
                    new_q = q
                else:
                    done_q += 1
                new_a = ans.get(hid(a))
                if new_a is None:
                    miss_a += 1
                    new_a = a
                else:
                    done_a += 1
                out.append([new_q, new_a])
            p["faqs"] = out

        total = done_a + miss_a
        print(
            f"  {lang}: answers {done_a}/{total} translated, {miss_a} missing | "
            f"questions {done_q}/{done_q + miss_q} translated, {miss_q} missing"
        )

        if not report_only:
            path.write_text(
                json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
            print(f"       written -> content/{lang}/products.json")


if __name__ == "__main__":
    main()
