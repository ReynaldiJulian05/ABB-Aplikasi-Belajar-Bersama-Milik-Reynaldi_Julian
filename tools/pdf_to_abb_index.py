#!/usr/bin/env python3
"""
ABB 2-Pass PDF-to-Index Extractor (v22)
=======================================
Supports:
- Pass 1: Extract text from PDF via pypdf (fallback: pdftotext). Detects image-only scans.
- Pass 2A: Inline format (Soal -> Opsi A-D/E -> Kunci -> Pembahasan).
- Pass 2B: Split-Section format (Soal 1..N in front pages, Answer Key table / Pembahasan at back).
- No-Key Quarantine: Questions without any extractable answer key go to needs_answer_key.txt.
- Honest Explanation Handling: Never hallucinates explanations; tags missing explanations as
  [STATUS_PEMBAHASAN: RINGKAS] with a factual key summary.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

LETTER_MAP = {"A": 0, "B": 1, "C": 2, "D": 3, "E": 4}


def extract_pdf_text(pdf_path: Path) -> tuple[str, int, bool]:
    """Return (text, page_count, is_image_only_scan)."""
    pages_text: list[str] = []
    page_count = 0
    try:
        from pypdf import PdfReader  # type: ignore

        reader = PdfReader(str(pdf_path))
        page_count = len(reader.pages)
        for p in reader.pages:
            try:
                pages_text.append(p.extract_text() or "")
            except Exception:
                pages_text.append("")
    except Exception:
        if shutil.which("pdftotext"):
            proc = subprocess.run(
                ["pdftotext", "-layout", str(pdf_path), "-"],
                capture_output=True,
                text=True,
                timeout=120,
            )
            text = proc.stdout or ""
            page_count = max(1, text.count("\f") + 1)
            avg_chars = len(text.strip()) / max(1, page_count)
            return text, page_count, avg_chars < 40
        raise

    full_text = "\n\n".join(pages_text)
    avg_chars = len(full_text.strip()) / max(1, page_count)
    return full_text, page_count, avg_chars < 40


def parse_answer_key_section(text: str) -> dict[int, str]:
    """Extract answer key pairs like '1. A', '2) C', '12.E' from the back half of a PDF."""
    keys: dict[int, str] = {}
    # Focus on sections after KUNCI / JAWABAN heading if present
    m = re.search(r"(?:KUNCI\s+JAWABAN|KUNCI\s+DAN\s+PEMBAHASAN|JAWABAN\s+DAN\s+PEMBAHASAN)", text, re.I)
    tail = text[m.start():] if m else text[int(len(text) * 0.55):]
    for km in re.finditer(r"(?:^|[\s\t])(\d{1,3})\s*[\.\)]\s*([A-E])(?=[\s\t,;]|$)", tail):
        num = int(km.group(1))
        if 1 <= num <= 250 and num not in keys:
            keys[num] = km.group(2).upper()
    return keys


def infer_subtes(mode: str, filename: str, text: str) -> str:
    fn = (filename or "").lower()
    if mode == "STAN":
        if any(k in fn for k in ("inggris", "tbi", "toefl", "toeic", "vocab")):
            return "TBI"
        if "tkp" in text.lower()[:500]:
            return "TKP"
        if "twk" in text.lower()[:500]:
            return "TWK"
        return "TPA"
    if mode == "SNBT":
        return "TPS"
    if mode == "CPNS":
        if "twk" in text.lower()[:600]:
            return "TWK"
        if "tkp" in text.lower()[:600]:
            return "TKP"
        return "TIU"
    return "UMUM"


def clean_line_noise(s: str) -> str:
    s = re.sub(r"\s+", " ", s or "").strip()
    s = re.sub(r"\s+([,.;:?!])", r"\1", s)
    return s


def extract_questions_from_text(
    raw_text: str,
    mode: str,
    source_name: str,
    max_questions: int = 200,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Return (valid_with_key, needs_answer_key)."""
    # Normalize line breaks
    text = raw_text.replace("\r\n", "\n").replace("\r", "\n")
    # Limit scanning window for huge multi-hundred-page books? No, parse full but cap output
    split_keys = parse_answer_key_section(text)
    default_sub = infer_subtes(mode, source_name, text)

    valid: list[dict[str, Any]] = []
    no_key: list[dict[str, Any]] = []

    # Match numbered question blocks: "1. ... \n A. ... \n B. ... \n C. ... \n D. ... (\n E. ...)"
    q_starts = list(re.finditer(r"(?:^|\n)\s*(\d{1,3})\s*[\.\)]\s+(?=[A-Z\"'“])", text))
    for idx, m in enumerate(q_starts):
        if len(valid) >= max_questions and len(no_key) >= 100:
            break
        q_num = int(m.group(1))
        if q_num < 1 or q_num > 250:
            continue
        start = m.end()
        end = q_starts[idx + 1].start() if idx + 1 < len(q_starts) else min(len(text), start + 1800)
        blk = text[start:end].strip()
        if len(blk) < 25 or len(blk) > 2500:
            continue

        m5 = re.search(
            r"(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?:\n\s*E[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:KUNCI|JAWABAN|PEMBAHASAN|SOLUSI|TIPS)\s*:|\n\n|$)",
            blk,
            re.I,
        )
        m4 = (
            re.search(
                r"(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:KUNCI|JAWABAN|PEMBAHASAN|SOLUSI|TIPS)\s*:|\n\n|$)",
                blk,
                re.I,
            )
            if not m5
            else None
        )
        om = m5 or m4
        if not om:
            continue

        soal_txt = clean_line_noise(blk[: om.start()])
        if len(soal_txt) < 12:
            continue
        opsi = [clean_line_noise(om.group(i)) for i in range(1, 6 if m5 else 5)]
        if any(len(o) < 1 or len(o) > 400 for o in opsi):
            continue

        inline_key_m = re.search(r"(?:KUNCI|JAWABAN)\s*[:\-]\s*([A-E])\b", blk, re.I)
        inline_exp_m = re.search(r"(?:PEMBAHASAN|SOLUSI)\s*[:\-]\s*([\s\S]{15,700})", blk, re.I)

        key_letter = inline_key_m.group(1).upper() if inline_key_m else split_keys.get(q_num)
        q_obj: dict[str, Any] = {
            "id": f"PDF-{mode}-{re.sub(r'[^A-Za-z0-9]', '', source_name)[:14].upper()}-{q_num:03d}-{len(valid)+len(no_key)+1}",
            "targetMode": mode,
            "subtes": default_sub,
            "topik": f"Ekstrak {source_name[:42]}",
            "kesulitan": "Sedang",
            "soal": soal_txt,
            "opsi": opsi,
            "sumberReferensi": source_name,
        }

        if not key_letter or LETTER_MAP.get(key_letter, 99) >= len(opsi):
            no_key.append(q_obj)
            continue

        k_idx = LETTER_MAP[key_letter]
        q_obj["kunci"] = k_idx
        if inline_exp_m:
            q_obj["pembahasan"] = clean_line_noise(inline_exp_m.group(1))
            q_obj["statusPembahasan"] = "LENGKAP"
        else:
            q_obj["pembahasan"] = f"Berdasarkan kunci jawaban pada sumber {source_name}, pilihan yang tepat adalah: {opsi[k_idx]}."
            q_obj["statusPembahasan"] = "RINGKAS"
        q_obj["bahas"] = q_obj["pembahasan"]
        valid.append(q_obj)

    return valid, no_key


def main() -> int:
    if len(sys.argv) < 3:
        print("Usage: python3 tools/pdf_to_abb_index.py <pdf_path> <MODE> [out_json]")
        return 1
    pdf_path = Path(sys.argv[1])
    mode = sys.argv[2].upper()
    text, pages, is_scan = extract_pdf_text(pdf_path)
    if is_scan:
        result = {"source": pdf_path.name, "mode": mode, "pages": pages, "is_scan": True, "valid": [], "no_key": []}
    else:
        valid, no_key = extract_questions_from_text(text, mode, pdf_path.name)
        result = {"source": pdf_path.name, "mode": mode, "pages": pages, "is_scan": False, "valid": valid, "no_key": no_key}
    if len(sys.argv) >= 4:
        Path(sys.argv[3]).write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    else:
        print(json.dumps({"source": result["source"], "pages": pages, "is_scan": is_scan, "valid_count": len(result["valid"]), "no_key_count": len(result["no_key"])}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
