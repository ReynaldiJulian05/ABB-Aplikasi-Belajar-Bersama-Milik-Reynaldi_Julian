#!/usr/bin/env python3
"""
ABB v15.0 Build Script (Python 3, Zero-Dependency)
Menggabungkan index.html + src/css/*.css + src/js/*.js menjadi 1 file
standalone utuh di dist/index.html (dapat dibuka langsung via file://)
sekaligus membuat dist/checksums.sha256.txt untuk verifikasi integritas.
"""
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
INDEX_IN = os.path.join(ROOT, "index.html")
DIST_DIR = os.path.join(ROOT, "dist")
INDEX_OUT = os.path.join(DIST_DIR, "index.html")
CHECKSUM_OUT = os.path.join(DIST_DIR, "checksums.sha256.txt")


def sha256_md5(path):
    with open(path, "rb") as f:
        data = f.read()
    return hashlib.sha256(data).hexdigest(), hashlib.md5(data).hexdigest(), len(data)


def main():
    os.makedirs(DIST_DIR, exist_ok=True)
    with open(INDEX_IN, "r", encoding="utf-8") as f:
        html = f.read()
    html = re.sub(r'[ \t]*<base\s+href="/"\s*/?>\r?\n?', "", html, flags=re.I)

    # Inline CSS <link rel="stylesheet" href="./src/css/..." />
    css_blocks = []
    def repl_css(m):
        rel = m.group(1)
        fp = os.path.normpath(os.path.join(ROOT, rel))
        with open(fp, "r", encoding="utf-8") as cf:
            css_blocks.append(cf.read().rstrip())
        return "__ABB_CSS_SLOT__" if len(css_blocks) == 1 else ""

    html = re.sub(r'[ \t]*<link\s+rel="stylesheet"\s+href="(\./src/css/[^"]+)"\s*/>\r?\n?', repl_css, html)
    html = html.replace("__ABB_CSS_SLOT__", "  <style>\n" + "\n\n".join(css_blocks) + "\n  </style>\n", 1)

    # Inline JS <script src="./src/js/..."></script>
    js_engine = []
    js_main = []
    def repl_js(m):
        rel = m.group(1)
        fp = os.path.normpath(os.path.join(ROOT, rel))
        with open(fp, "r", encoding="utf-8") as jf:
            code = jf.read().rstrip()
        if "01-engine-v13.js" in rel:
            js_engine.append(code)
            return "__ABB_ENGINE_SLOT__"
        js_main.append(code)
        return "__ABB_MAIN_JS_SLOT__" if len(js_main) == 1 else ""

    html = re.sub(r'<script\s+src="(\./src/js/[^"]+)"></script>\r?\n?', repl_js, html)
    html = html.replace("__ABB_ENGINE_SLOT__", '<script id="abbV13Engine">\n' + "\n".join(js_engine) + "\n</script>\n", 1)
    html = html.replace("__ABB_MAIN_JS_SLOT__", "<script>\n" + "\n\n".join(js_main) + "\n</script>\n", 1)

    # Remove external manifest/apple-touch-icon links only? Keep them harmless for HTTP usage!
    with open(INDEX_OUT, "w", encoding="utf-8") as f:
        f.write(html)

    # Generate checksum report
    targets = ["index.html", "dist/index.html", "manifest.json", "sw.js", "LICENSE", "COPYRIGHT-NOTICE.md"]
    for sub in ("src/css", "src/js", "icons"):
        d = os.path.join(ROOT, sub)
        if os.path.isdir(d):
            for fn in sorted(os.listdir(d)):
                targets.append(f"{sub}/{fn}")

    lines = [
        "# ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA)",
        "# Build Fingerprint: ABB-V15-MODULAR-PWA-20261214",
        "# Author: Reynaldi Julian (reynaldijulian05@gmail.com)",
        "# Format: <SHA-256>  <MD5>  <BYTES>  <PATH>",
        "",
    ]
    for rel in targets:
        fp = os.path.join(ROOT, rel)
        if os.path.isfile(fp):
            s256, md5, sz = sha256_md5(fp)
            lines.append(f"{s256}  {md5}  {sz:>10d}  {rel}")

    with open(CHECKSUM_OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    s256, md5, sz = sha256_md5(INDEX_OUT)
    line_cnt = html.count("\n") + 1
    print(f"[build.py] Built dist/index.html ({sz:,} bytes, {line_cnt:,} lines)")
    print(f"[build.py] SHA-256: {s256}")
    print(f"[build.py] MD5    : {md5}")
    print(f"[build.py] Checksums saved -> dist/checksums.sha256.txt ({len(targets)} files)")


if __name__ == "__main__":
    main()
