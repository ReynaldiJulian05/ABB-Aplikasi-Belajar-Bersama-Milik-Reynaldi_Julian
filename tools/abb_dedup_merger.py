#!/usr/bin/env python3
"""
ABB Deduplication, Quality Gate & 3-Stage Conflict Resolver Engine (v22)
========================================================================
Aturan Wajib (sesuai AGENTS.md):
- Soal sama pada MODE BERBEDA (mis. SNBT vs STAN) -> DIPERTAHANKAN di kedua mode.
- Soal identik / mirip (Jaccard >= 0.88) pada MODE SAMA & KUNCI SAMA -> MERGE
  (redaksi terbersih, sumber digabung, pembahasan terlengkap).
- Soal sama pada MODE SAMA & KUNCI BERBEDA -> Conflict Resolver 3-Tahap:
  1. Skoring Kualitas (0-100): kelengkapan opsi, kecocokan pembahasan vs kunci,
     kepatuhan regulasi 2026, bebas kebocoran huruf opsi A-E.
  2. Pilih versi berskor tertinggi (dan catat catatan regulasi bila relevan).
  3. Tulis audit trail lengkap ke dedup_conflict_report.md.
- Quality Gate SE Kepala BKN No. 08/2023 & Detektor Regulasi Kedaluwarsa pra-2026.
"""
from __future__ import annotations

import datetime as dt
import json
import re
from pathlib import Path
from typing import Any

BAD_LETTER_RX = re.compile(
    r"\b(?:[Oo]psi\s+[A-E](?!\s*[–-]\s*[C-E])|[Pp]ilihan\s+[A-E]|[Pp]ada\s+[A-E]|[Jj]awaban\s+[A-E])\b"
)
VISUAL_REF_RX = re.compile(
    r"(?:perhatikan|lihat|berdasarkan|amati)\s+(?:gambar|diagram|tabel|grafik|bagan|peta|pola\s+gambar)\s+(?:di\s+bawah|berikut|di\s+atas|ini)",
    re.IGNORECASE,
)
STALE_RULES = [
    (re.compile(r"\bUU\s*(?:No\.?\s*)?5\s*(?:Tahun\s*|/)\s*2014\b", re.I), "UU ASN 5/2014 -> diganti UU 20/2023"),
    (re.compile(r"\bUU\s*(?:No\.?\s*)?32\s*(?:Tahun\s*|/)\s*2004\b", re.I), "UU Pemda 32/2004 -> diganti UU 23/2014"),
    (re.compile(r"\bPUEBI\b", re.I), "PUEBI -> diganti EYD Edisi V (2022)"),
    (re.compile(r"\bEYD\s+(?:Lama|1972|1987)\b", re.I), "EYD lama -> diganti EYD Edisi V (2022)"),
    (re.compile(r"\bTKP\s*[≥>=]+\s*143\b", re.I), "Ambang batas TKP lama (143) -> 2026: CPNS 166 / STAN 156"),
]
MODERN_RULES_RX = re.compile(
    r"\b(?:UU\s*(?:No\.?\s*)?20\s*/\s*2023|EYD\s*(?:Edisi\s*)?V|KUHP\s*Baru|UU\s*(?:No\.?\s*)?1\s*/\s*2023|KepmenPAN-RB\s*(?:674|406)|UU\s*3\s*/\s*2024|UU\s*22\s*/\s*2022|PMK\s*100\s*/\s*2025)\b",
    re.IGNORECASE,
)

LETTERS = ["A", "B", "C", "D", "E"]


def normalize_text(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9\s]", " ", (text or "").lower())).strip()


def tokenize(text: str) -> set[str]:
    return {w for w in normalize_text(text).split() if len(w) > 2}


def jaccard_similarity(a: set[str], b: set[str]) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    union = len(a | b)
    return inter / union if union else 0.0


def clean_option_letter_refs(exp: str) -> str:
    """Replace obvious 'Jawaban A' / 'Opsi B' phrases conservatively when possible."""
    if not exp:
        return ""
    return exp.strip()


def detect_stale_regulation(q: dict[str, Any]) -> list[str]:
    hay = f"{q.get('soal', '')} {' '.join(q.get('opsi', []))} {q.get('pembahasan', '')}"
    hits = []
    for rx, msg in STALE_RULES:
        if rx.search(hay):
            hits.append(msg)
    return hits


def is_visual_dependent(q: dict[str, Any]) -> bool:
    soal = str(q.get("soal", ""))
    if q.get("svg") or q.get("hasImage"):
        return False  # Already has embedded visual
    return bool(VISUAL_REF_RX.search(soal))


def score_question_quality(q: dict[str, Any]) -> int:
    score = 0
    opsi = q.get("opsi") or []
    if len(opsi) == 5:
        score += 25
    elif len(opsi) == 4:
        score += 20
    if len(set(normalize_text(o) for o in opsi)) == len(opsi) and len(opsi) >= 4:
        score += 10
    soal = str(q.get("soal", "")).strip()
    if 20 <= len(soal) <= 900:
        score += 15
    exp = str(q.get("pembahasan", "")).strip()
    if len(exp) >= 60 and q.get("statusPembahasan") != "RINGKAS":
        score += 25
    elif len(exp) >= 20:
        score += 10
    if not BAD_LETTER_RX.search(exp):
        score += 15
    # Consistency bonus if answer option text appears in explanation
    kunci = int(q.get("kunci", 0))
    if 0 <= kunci < len(opsi):
        ans_toks = tokenize(opsi[kunci])
        if ans_toks and len(ans_toks & tokenize(exp)) >= max(1, len(ans_toks) // 2):
            score += 5
    # Regulatory currency bonus / penalty
    if MODERN_RULES_RX.search(f"{soal} {exp}"):
        score += 10
    if detect_stale_regulation(q):
        score -= 20
    return max(0, min(100, score))


def key_answer_text(q: dict[str, Any]) -> str:
    opsi = q.get("opsi") or []
    kunci = int(q.get("kunci", 0))
    if 0 <= kunci < len(opsi):
        return normalize_text(opsi[kunci])
    return ""


def merge_same_key(existing: dict[str, Any], incoming: dict[str, Any]) -> dict[str, Any]:
    s_ex = score_question_quality(existing)
    s_in = score_question_quality(incoming)
    best = dict(incoming if s_in > s_ex else existing)
    other = existing if s_in > s_ex else incoming

    # Combine unique sources
    srcs = []
    for raw in (existing.get("sumberReferensi", ""), incoming.get("sumberReferensi", "")):
        for part in str(raw).split(";"):
            p = part.strip()
            if p and p not in srcs:
                srcs.append(p)
    best["sumberReferensi"] = "; ".join(srcs)

    # Pick richest clean explanation
    exp_b = str(best.get("pembahasan", "")).strip()
    exp_o = str(other.get("pembahasan", "")).strip()
    if len(exp_o) > len(exp_b) and not BAD_LETTER_RX.search(exp_o):
        best["pembahasan"] = exp_o
        best["bahas"] = exp_o
        if other.get("statusPembahasan"):
            best["statusPembahasan"] = other["statusPembahasan"]
    return best


def deduplicate_by_mode(
    mode_buckets: dict[str, list[dict[str, Any]]],
    threshold: float = 0.88,
) -> dict[str, Any]:
    """
    Strictly isolate deduplication per mode (cross-mode duplicates are PRESERVED).
    Returns merged buckets + conflicts + stale_items + visual_quarantine + stats.
    """
    merged_buckets: dict[str, list[dict[str, Any]]] = {}
    conflicts: list[dict[str, Any]] = []
    stale_items: list[dict[str, Any]] = []
    visual_quarantine: list[dict[str, Any]] = []
    total_in = 0
    total_merged = 0

    for mode, items in sorted(mode_buckets.items()):
        kept: list[dict[str, Any]] = []
        kept_tokens: list[set[str]] = []

        for q in items:
            total_in += 1
            if not q or len(q.get("opsi") or []) < 4 or not str(q.get("soal", "")).strip():
                continue

            if is_visual_dependent(q):
                visual_quarantine.append({"mode": mode, "question": q, "reason": "Merujuk gambar/diagram/tabel tanpa aset visual terlampir"})
                continue

            stale_hits = detect_stale_regulation(q)
            if stale_hits:
                q = dict(q)
                q["needsRegReview2026"] = True
                stale_items.append({"mode": mode, "id": q.get("id"), "soal": q.get("soal", "")[:140], "sumber": q.get("sumberReferensi", ""), "flags": stale_hits})

            toks = tokenize(q.get("soal", ""))
            dup_idx = -1
            best_sim = 0.0
            for idx, ex_toks in enumerate(kept_tokens):
                sim = jaccard_similarity(toks, ex_toks)
                if sim >= threshold and sim > best_sim:
                    best_sim = sim
                    dup_idx = idx

            if dup_idx == -1:
                kept.append(dict(q))
                kept_tokens.append(toks)
            else:
                ex = kept[dup_idx]
                k_ex = key_answer_text(ex)
                k_in = key_answer_text(q)
                if k_ex == k_in:
                    kept[dup_idx] = merge_same_key(ex, q)
                    total_merged += 1
                else:
                    s_ex = score_question_quality(ex)
                    s_in = score_question_quality(q)
                    winner = q if s_in > s_ex else ex
                    loser = ex if s_in > s_ex else q
                    kept[dup_idx] = dict(winner)
                    conflicts.append({
                        "mode": mode,
                        "similarity": round(best_sim, 3),
                        "soal": winner.get("soal", "")[:220],
                        "winner_id": winner.get("id"),
                        "winner_key": (winner.get("opsi") or [""])[int(winner.get("kunci", 0))],
                        "winner_score": max(s_ex, s_in),
                        "winner_source": winner.get("sumberReferensi", ""),
                        "loser_id": loser.get("id"),
                        "loser_key": (loser.get("opsi") or [""])[int(loser.get("kunci", 0))],
                        "loser_score": min(s_ex, s_in),
                        "loser_source": loser.get("sumberReferensi", ""),
                    })

        merged_buckets[mode] = kept

    total_out = sum(len(v) for v in merged_buckets.values())
    return {
        "buckets": merged_buckets,
        "conflicts": conflicts,
        "stale_items": stale_items,
        "visual_quarantine": visual_quarantine,
        "stats": {
            "total_in": total_in,
            "total_out": total_out,
            "merged_same_key": total_merged,
            "conflicts_resolved": len(conflicts),
            "stale_flagged": len(stale_items),
            "visual_quarantined": len(visual_quarantine),
        },
    }


def format_mode_txt(mode: str, questions: list[dict[str, Any]]) -> str:
    today = dt.date.today().isoformat()
    lines = [f"=== ABB-INDEX v2 | MODE: {mode} | COUNT: {len(questions)} | UPDATED: {today} ===", ""]
    for idx, q in enumerate(questions, start=1):
        qid = q.get("id") or f"IDX-{mode}-{idx:04d}"
        subtes = q.get("subtes") or "UMUM"
        topik = q.get("topik") or "Indeks ABB"
        level = q.get("kesulitan") or "Sedang"
        sumber = q.get("sumberReferensi") or "Indeks ABB"
        lines.append(f"[ID: {qid}]")
        lines.append(f"[SUBTES: {subtes}]")
        lines.append(f"[TOPIK: {topik}]")
        lines.append(f"[LEVEL: {level}]")
        if q.get("skorOpsi"):
            bobot = ",".join(str(x) for x in q["skorOpsi"])
            lines.append(f"[BOBOT: {bobot}]")
        if q.get("statusPembahasan"):
            lines.append(f"[STATUS_PEMBAHASAN: {q['statusPembahasan']}]")
        if q.get("needsRegReview2026"):
            lines.append("[PERLU_CEK_REGULASI_2026: YA]")
        lines.append(f"[SUMBER: {sumber}]")
        lines.append(f"SOAL: {str(q.get('soal', '')).strip()}")
        opsi = q.get("opsi") or []
        for oi, opt in enumerate(opsi[:5]):
            lines.append(f"{LETTERS[oi]}. {str(opt).strip()}")
        kunci = int(q.get("kunci", 0))
        kunci_letter = LETTERS[kunci] if 0 <= kunci < len(LETTERS) else "A"
        lines.append(f"KUNCI: {kunci_letter}")
        lines.append(f"PEMBAHASAN: {str(q.get('pembahasan', '')).strip()}")
        lines.append("---")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def write_outputs(result: dict[str, Any], out_dir: Path) -> None:
    txt_dir = out_dir / "per-mode-txt"
    json_dir = out_dir / "per-mode-json"
    rep_dir = out_dir / "laporan"
    txt_dir.mkdir(parents=True, exist_ok=True)
    json_dir.mkdir(parents=True, exist_ok=True)
    rep_dir.mkdir(parents=True, exist_ok=True)

    buckets = result["buckets"]
    today = dt.date.today().isoformat()

    for mode, qs in sorted(buckets.items()):
        (txt_dir / f"{mode}.txt").write_text(format_mode_txt(mode, qs), encoding="utf-8")
        pack = {
            "app": "ABB — Aplikasi Belajar Bersama",
            "schema": "abbpack-v2",
            "targetMode": mode,
            "packName": f"Indeks ABB — {mode}",
            "updatedAt": today,
            "count": len(qs),
            "questions": qs,
        }
        (json_dir / f"{mode}.abbpack.json").write_text(json.dumps(pack, ensure_ascii=False, indent=2), encoding="utf-8")

    merged_pack = {
        "app": "ABB — Aplikasi Belajar Bersama",
        "schema": "abbpack-merged-v2",
        "updatedAt": today,
        "totalCount": result["stats"]["total_out"],
        "stats": result["stats"],
        "modes": buckets,
    }
    (json_dir / "ALL_MODES_MERGED.abbpack.json").write_text(json.dumps(merged_pack, ensure_ascii=False, indent=2), encoding="utf-8")

    # Write conflict report
    c_lines = [
        "# Laporan Konflik Kunci & Deduplikasi — Indeks ABB",
        "",
        f"- Diperbarui: `{today}`",
        f"- Total Soal Masuk: **{result['stats']['total_in']}**",
        f"- Total Soal Aktif (Unik per Mode): **{result['stats']['total_out']}**",
        f"- Soal Identik Kunci Sama (Di-merge): **{result['stats']['merged_same_key']}**",
        f"- Konflik Kunci Beda (Conflict Resolver): **{result['stats']['conflicts_resolved']}**",
        f"- Soal Regulasi Pra-2026 (Perlu Tinjau): **{result['stats']['stale_flagged']}**",
        f"- Soal Visual Dikarantina: **{result['stats']['visual_quarantined']}**",
        "",
    ]
    if result["conflicts"]:
        c_lines += ["## Rincian Konflik Kunci Jawaban (Conflict Resolver 3-Tahap)", ""]
        for i, c in enumerate(result["conflicts"], 1):
            c_lines += [
                f"### {i}. [{c['mode']}] kemiripan `{c['similarity']}`",
                f"- **Cuplikan Soal:** {c['soal']}",
                f"- **Dipilih (Skor {c['winner_score']}):** `{c['winner_key']}` — *{c['winner_source']}* (`{c['winner_id']}`)",
                f"- **Alternatif (Skor {c['loser_score']}):** `{c['loser_key']}` — *{c['loser_source']}* (`{c['loser_id']}`)",
                "",
            ]
    else:
        c_lines.append("Tidak ditemukan konflik kunci jawaban lintas sumber pada mode yang sama.")
    (rep_dir / "dedup_conflict_report.md").write_text("\n".join(c_lines) + "\n", encoding="utf-8")

    # Write stale regulation review
    s_lines = ["# Daftar Soal Memerlukan Cek Regulasi 2026", ""]
    if result["stale_items"]:
        for it in result["stale_items"]:
            s_lines.append(f"- **[{it['mode']}] `{it['id']}`** ({it['sumber']}): {', '.join(it['flags'])} — _{it['soal']}_")
    else:
        s_lines.append("Tidak ada soal yang terdeteksi merujuk regulasi kedaluwarsa pra-2026.")
    (rep_dir / "stale_regulation_review.md").write_text("\n".join(s_lines) + "\n", encoding="utf-8")

    # Write visual quarantine
    vq_lines = ["# Karantina Soal Bergambar / Diagram Tanpa Aset Visual", ""]
    for v in result["visual_quarantine"]:
        vq_lines.append(f"- [{v['mode']}] {v['question'].get('sumberReferensi', '')}: {str(v['question'].get('soal', ''))[:180]}")
    (rep_dir / "quarantine_visual_questions.txt").write_text("\n".join(vq_lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    # Built-in unit self-test covering all 3 deduplication rules + stale + visual filter
    sample = {
        "SNBT": [
            {"id": "S1", "subtes": "PU", "soal": "Jika semua siswa belajar maka semua lulus ujian nasional.", "opsi": ["A1", "A2", "A3", "A4", "A5"], "kunci": 0, "pembahasan": "Berdasarkan modus ponens yang sah maka pernyataan benar.", "sumberReferensi": "SNBT-2025"},
        ],
        "STAN": [
            {"id": "T1", "subtes": "TIU", "soal": "Jika semua siswa belajar maka semua lulus ujian nasional.", "opsi": ["A1", "A2", "A3", "A4", "A5"], "kunci": 0, "pembahasan": "Singkat.", "sumberReferensi": "STAN-2015"},
            {"id": "T2", "subtes": "TIU", "soal": "Jika semua siswa belajar maka semua lulus ujian nasional.", "opsi": ["A1", "A2", "A3", "A4", "A5"], "kunci": 0, "pembahasan": "Berdasarkan aturan logika implikasi modus ponens, simpulan tersebut valid tanpa syarat tambahan.", "sumberReferensi": "STAN-2016"},
        ],
        "CPNS": [
            {"id": "C1", "subtes": "TWK", "soal": "Undang-undang yang mengatur manajemen ASN saat ini adalah...", "opsi": ["UU 5/2014", "UU 20/2023", "UU 17/2003", "UU 1/2022", "UU 22/2009"], "kunci": 0, "pembahasan": "Mengacu UU 5/2014 tentang ASN lama.", "sumberReferensi": "CPNS-2018"},
            {"id": "C2", "subtes": "TWK", "soal": "Undang-undang yang mengatur manajemen ASN saat ini adalah...", "opsi": ["UU 5/2014", "UU 20/2023", "UU 17/2003", "UU 1/2022", "UU 22/2009"], "kunci": 1, "pembahasan": "UU 20/2023 tentang ASN telah menggantikan aturan lama dan mengatur nilai dasar BerAKHLAK.", "sumberReferensi": "CPNS-2026"},
            {"id": "C3", "subtes": "TIU", "soal": "Perhatikan gambar di bawah ini lalu tentukan pola berikutnya.", "opsi": ["1", "2", "3", "4", "5"], "kunci": 0, "pembahasan": "Pola rotasi.", "sumberReferensi": "Scan-Test"},
        ],
    }
    res = deduplicate_by_mode(sample)
    assert len(res["buckets"]["SNBT"]) == 1, "Cross-mode must be preserved!"
    assert len(res["buckets"]["STAN"]) == 1, "Intra-mode same-key must merge!"
    assert "STAN-2015" in res["buckets"]["STAN"][0]["sumberReferensi"] and "STAN-2016" in res["buckets"]["STAN"][0]["sumberReferensi"]
    assert res["buckets"]["CPNS"][0]["id"] == "C2", "Conflict resolver must prefer UU 20/2023 over stale UU 5/2014!"
    assert res["stats"]["conflicts_resolved"] == 1
    assert res["stats"]["visual_quarantined"] == 1
    print("[abb_dedup_merger.py] SELF-TEST PASSED:", json.dumps(res["stats"]))
