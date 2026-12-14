#!/usr/bin/env python3
"""
ABB v15.0 Automated Verification & Copyright Hygiene Audit
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))


def scan_js_balance(code):
    i, n = 0, len(code)
    in_str = None
    in_lc = in_bc = False
    line = 1
    stack = []
    issues = []
    while i < n:
        ch = code[i]
        nx = code[i + 1] if i + 1 < n else ""
        if ch == "\n":
            if in_str in ('"', "'"):
                issues.append(f"L{line}: Unterminated {in_str} string")
                in_str = None
            in_lc = False
            line += 1
            i += 1
            continue
        if in_lc:
            i += 1
            continue
        if in_bc:
            if ch == "*" and nx == "/":
                in_bc = False
                i += 2
                continue
            i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if in_str == "`" and ch == "$" and nx == "{":
                stack.append(("${", line))
                in_str = None
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch == "/" and nx == "/":
            in_lc = True
            i += 2
            continue
        if ch == "/" and nx == "*":
            in_bc = True
            i += 2
            continue
        if ch == "/":
            prev = code[:i].rstrip()
            if not prev or prev[-1] in "(=,[!&|?:;{}+-*%~^<>":
                j = i + 1
                in_cc = False
                while j < n and code[j] != "\n":
                    if code[j] == "\\":
                        j += 2
                        continue
                    if code[j] == "[":
                        in_cc = True
                    elif code[j] == "]":
                        in_cc = False
                    elif code[j] == "/" and not in_cc:
                        break
                    j += 1
                if j < n and code[j] == "/":
                    i = j + 1
                    while i < n and code[i].isalpha():
                        i += 1
                    continue
        if ch in ('"', "'", "`"):
            in_str = ch
            i += 1
            continue
        if ch in "([{":
            stack.append((ch, line))
        elif ch == "}":
            if not stack:
                issues.append(f"L{line}: Extra }}")
            elif stack[-1][0] == "${":
                stack.pop()
                in_str = "`"
            elif stack[-1][0] == "{":
                stack.pop()
            else:
                issues.append(f"L{line}: Mismatched }}, top={stack[-1]}")
        elif ch == ")":
            if not stack or stack[-1][0] != "(":
                issues.append(f"L{line}: Mismatched )")
            else:
                stack.pop()
        elif ch == "]":
            if not stack or stack[-1][0] != "[":
                issues.append(f"L{line}: Mismatched ]")
            else:
                stack.pop()
        i += 1
    if in_str:
        issues.append(f"EOF: Unclosed string {in_str}")
    if in_bc:
        issues.append("EOF: Unclosed block comment")
    if stack:
        issues.append(f"EOF: Unclosed stack {stack[-5:]}")
    return issues


def main():
    failures = []

    # 1. Check all modular JS files
    js_dir = os.path.join(ROOT, "src/js")
    for fn in sorted(os.listdir(js_dir)):
        if not fn.endswith(".js"):
            continue
        with open(os.path.join(js_dir, fn), "r", encoding="utf-8") as f:
            code = f.read()
        iss = scan_js_balance(code)
        if iss:
            failures.append(f"JS syntax/balance in {fn}: {iss[:3]}")
        if "[cite:" in code:
            failures.append(f"Citation tag leak in {fn}")

    # 2. Check manifest.json
    with open(os.path.join(ROOT, "manifest.json"), "r", encoding="utf-8") as f:
        man = json.load(f)
    for icon in man.get("icons", []):
        ip = os.path.normpath(os.path.join(ROOT, icon["src"]))
        if not os.path.isfile(ip):
            failures.append(f"Missing manifest icon: {icon['src']}")

    # 3. Check modular index.html references
    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        m_html = f.read()
    for rel in re.findall(r'(?:src|href)="(\./[^"]+)"', m_html):
        fp = os.path.normpath(os.path.join(ROOT, rel))
        if not os.path.exists(fp):
            failures.append(f"Broken local asset link in index.html: {rel}")

    # 4. Check standalone dist/index.html
    dist_path = os.path.join(ROOT, "dist/index.html")
    if not os.path.isfile(dist_path):
        failures.append("dist/index.html missing — run build.py first")
    else:
        with open(dist_path, "r", encoding="utf-8") as f:
            d_html = f.read()
        checks = {
            "exactly_2_script_close_tags": d_html.count("</script>") == 2,
            "author_present": "Reynaldi Julian" in d_html,
            "email_present": "reynaldijulian05@gmail.com" in d_html,
            "gratis_present": "GRATIS" in d_html.upper(),
            "fingerprint_v15": d_html.count("ABB-V15-MODULAR-PWA-20261214") == 2,
            "disclaimer_non_affiliation": "Disclaimer Non-Afiliasi" in d_html,
            "no_arsip_soal_asli": "Arsip Soal Asli" not in d_html,
            "no_naskah_asli_modul6": "analisis naskah asli" not in d_html.lower(),
            "no_ocr_buku_1000": "OCR dari buku 1.000 soal" not in d_html,
            "no_cite_tag": "[cite:" not in d_html,
            "no_external_cdn": not bool(re.search(r'<(?:script|link|img)[^>]*(?:src|href)=["\']https?://', d_html, re.I)),
            "pwa_runtime_present": "window.AbbPWA" in d_html and "window.abbSanitizeHtml" in d_html,
        }
        for k, ok in checks.items():
            if not ok:
                failures.append(f"dist/index.html failed check: {k}")

    # 5. Required repo & legal files
    for req in ["README.md", "LICENSE", "COPYRIGHT-NOTICE.md", "SECURITY.md", "CHANGELOG.md", "sw.js", "wrangler.toml", "_headers", ".gitignore"]:
        if not os.path.isfile(os.path.join(ROOT, req)):
            failures.append(f"Missing required repo file: {req}")

    if failures:
        print("[verify.py] FAILED:")
        for fl in failures:
            print("  -", fl)
        sys.exit(1)
    print("[verify.py] ALL VERIFICATION & COPYRIGHT-HYGIENE CHECKS PASSED!")


if __name__ == "__main__":
    main()
