#!/usr/bin/env python3
"""
ABB Document Indexer (Zero External Dependency)
Builds:
  - knowledge-index/sscasn-index.json
  - ABB-Aplikasi-Belajar-Bersama-v15/src/js/30-sscasn-doc-index.js (< 200 KB)
Optionally indexes local private text/json summaries placed in knowledge-sources/private/
(gitignored — never committed to public repo).
"""
import argparse
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_CORPUS = os.path.join(ROOT, "knowledge-sources", "public", "sscasn-official-corpus.json")
PRIVATE_DIR = os.path.join(ROOT, "knowledge-sources", "private")
INDEX_OUT = os.path.join(ROOT, "knowledge-index", "sscasn-index.json")
JS_OUT = os.path.join(ROOT, "ABB-Aplikasi-Belajar-Bersama-v15", "src", "js", "30-sscasn-doc-index.js")


def tokenize(text):
    return [w for w in re.findall(r"[a-z0-9]+", (text or "").lower()) if len(w) >= 2]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--private", action="store_true", help="Include local gitignored private JSON/TXT summaries")
    args = parser.parse_args()

    with open(PUBLIC_CORPUS, "r", encoding="utf-8") as f:
        data = json.load(f)

    docs = list(data.get("documents", []))
    if args.private and os.path.isdir(PRIVATE_DIR):
        for fn in sorted(os.listdir(PRIVATE_DIR)):
            if fn.endswith(".txt"):
                fp = os.path.join(PRIVATE_DIR, fn)
                with open(fp, "r", encoding="utf-8", errors="ignore") as pf:
                    excerpt = pf.read(400).strip()
                docs.append({
                    "id": "PRIV-" + re.sub(r"[^A-Z0-9]+", "-", fn.upper()).strip("-"),
                    "title": f"[Pribadi] {fn}",
                    "track": "PRIVATE",
                    "aspek": "Catatan Lokal",
                    "year": 2026,
                    "excerpt": excerpt,
                    "keywords": list(dict.fromkeys(tokenize(excerpt)))[:12],
                    "localOnly": True,
                })

    os.makedirs(os.path.dirname(INDEX_OUT), exist_ok=True)
    index_payload = {
        "version": data.get("version", "2026.12"),
        "count": len(docs),
        "documents": docs,
    }
    with open(INDEX_OUT, "w", encoding="utf-8") as f:
        json.dump(index_payload, f, ensure_ascii=False, indent=2)

    js_code = (
        "/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/30-sscasn-doc-index.js */\n"
        "/* Dihasilkan otomatis oleh tools/index-sscasn-docs.py (100% Offline, < 200 KB) */\n"
        "(function initSscasnDocIndex(global) {\n"
        '  "use strict";\n'
        "  const DOCS = " + json.dumps(docs, ensure_ascii=False) + ";\n"
        "  const BY_ID = {};\n"
        "  DOCS.forEach(d => { BY_ID[d.id] = d; });\n"
        "  function getById(id) { return BY_ID[id] || null; }\n"
        "  function getByIds(ids) { return (Array.isArray(ids) ? ids : []).map(getById).filter(Boolean); }\n"
        "  function search(query, track) {\n"
        '    const q = String(query || "").toLowerCase().trim();\n'
        "    return DOCS.filter(d => {\n"
        '      if (track && track !== "ALL" && d.track !== track && d.track !== "SHARED") return false;\n'
        "      if (!q) return true;\n"
        '      const hay = (d.title + " " + d.aspek + " " + d.excerpt + " " + (d.keywords || []).join(" ")).toLowerCase();\n'
        "      return hay.includes(q);\n"
        "    });\n"
        "  }\n"
        "  global.ABB_DOC_INDEX = { version: " + json.dumps(index_payload["version"]) + ", documents: DOCS, getById, getByIds, search };\n"
        '})(typeof window !== "undefined" ? window : globalThis);\n'
    )
    with open(JS_OUT, "w", encoding="utf-8") as f:
        f.write(js_code)

    sz = os.path.getsize(JS_OUT)
    print(f"[index-sscasn-docs.py] Indexed {len(docs)} documents -> {JS_OUT} ({sz:,} bytes)")
    if sz >= 200 * 1024:
        raise SystemExit("ERROR: 30-sscasn-doc-index.js exceeds 200 KB budget!")


if __name__ == "__main__":
    main()
