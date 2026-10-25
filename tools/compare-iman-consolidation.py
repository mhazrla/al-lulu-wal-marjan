"""Compare the user-authored Kitab Iman consolidation with built app text.

This is a review queue, not a verdict on translation accuracy. The consolidation
itself warns that most translations and Arabic texts remain unverified.
"""

import csv
import json
import re
import unicodedata
from pathlib import Path

from rapidfuzz import fuzz


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "Bab_1_Iman_129_Hadis_Daftar_Konsolidasi_Dengan_Status.txt"
CONTENT = ROOT / "data" / "content.js"
REPORT = ROOT / "reports" / "kitab-iman-vs-konsolidasi.csv"
ENTRY = re.compile(r"^HADIS KE-(\d+)\s*[—-].*?(?=^={20,}\s*$|\Z)", re.M | re.S)


def field(block, label, next_label):
    match = re.search(rf"^{re.escape(label)}:\s*\n?(.*?)(?=^{re.escape(next_label)}[^\n]*:|\Z)", block, re.M | re.S)
    return match.group(1).strip() if match else ""


def normalize(text):
    text = unicodedata.normalize("NFKC", text).casefold()
    text = re.sub(r"\b(?:radhiyallahu ['’]anhu|r\.a\.)\b", "", text)
    text = text.replace("ﷺ", "")
    return " ".join(re.findall(r"[a-z0-9]+", text))


def main():
    raw = SOURCE.read_text(encoding="utf-8-sig")
    blocks = {int(match.group(1)): match.group(0) for match in ENTRY.finditer(raw)}
    if set(blocks) != set(range(5, 134)):
        raise RuntimeError(f"Konsolidasi tidak memuat 129 hadis: {sorted(set(range(5, 134)) - set(blocks))}")

    source = CONTENT.read_text(encoding="utf-8")
    data = json.loads(source[source.index("=") + 1 :].strip().removesuffix(";"))
    entries = {
        entry["number"]: entry
        for chapter in data["chapters"]
        if chapter["id"] == "002"
        for entry in chapter["entries"]
        if entry["kind"] == "hadith"
    }
    if set(entries) != set(blocks):
        raise RuntimeError("Nomor hadis aplikasi dan konsolidasi berbeda")

    rows = []
    for number, block in blocks.items():
        translation = field(block, "TERJEMAHAN INDONESIA (dari PDF, koreksi TERBATAS; tidak sepenuhnya diverifikasi)", "SUMBER DALAM BUKU")
        book_source = field(block, "SUMBER DALAM BUKU", "DORAR — RIWAYAT YANG DIPETAKAN")
        arabic = field(block, "TEKS ARAB", "TERJEMAHAN INDONESIA")
        status = re.search(r"^STATUS MATAN:\s*(.+)$", block, re.M)
        link = re.search(r"https://dorar\.net/(?:h/|hadith/)[^\s]+", block)
        app_translation = entries[number]["translation"]
        app_body = re.sub(r"\s*\(HR\. Bukhari,.*$", "", app_translation, flags=re.S)
        rows.append({
            "number": number,
            "pdf_pages": re.search(r"^HALAMAN CETAK:\s*(.+)$", block, re.M).group(1),
            "translation_similarity_pct": f"{fuzz.ratio(normalize(translation), normalize(app_body)):.1f}",
            "arabic_available": "ya" if arabic and not arabic.startswith(("[BELUM", "[TIDAK")) else "tidak",
            "matan_status": status.group(1) if status else "",
            "dorar_url": link.group(0) if link else "",
            "translation_in_consolidation": translation,
            "translation_in_app": app_body,
            "book_source": book_source,
        })

    with REPORT.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    print(f"{len(rows)} hadis dibandingkan; {sum(bool(row['dorar_url']) for row in rows)} tautan Dorar; laporan: {REPORT}")
    print("Kemiripan terendah:", [(row["number"], row["translation_similarity_pct"]) for row in sorted(rows, key=lambda row: float(row["translation_similarity_pct"]))[:20]])


if __name__ == "__main__":
    main()
