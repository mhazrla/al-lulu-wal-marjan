"""Build a per-hadith review queue for Kitab Iman from the supplied PDF.

OCR similarity is a triage signal. It never marks a hadith as verified.
Run with Python that has rapidfuzz installed:
  python tools/audit-iman-pdf.py
"""

import csv
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

from rapidfuzz import fuzz


ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"
CONTENT = ROOT / "data" / "content.js"
REPORT = ROOT / "reports" / "kitab-iman-verification.csv"
PDFTOTEXT = shutil.which("pdftotext") or r"C:\Program Files\Git\mingw64\bin\pdftotext.exe"
MARKER = re.compile(r"\bHAD.{0,14}?(\d{1,3})\b", re.IGNORECASE)
PDF_SHA256 = "ED754131B9EE6CA7FD60DCDE913F8C7C38748A9FC1FA50FBE200EA00083CEBBF"
KNOWN_FINDINGS = {
    103: (
        "PDF hlm. 101 menerjemahkan Sidratul Muntaha sebagai kubah dan daun jendela; Arab menyebut buah seperti tempayan Hajar dan daun seperti telinga gajah.",
        "Ikuti terjemahan PDF di aplikasi; catat dugaan salah terjemah. Audit seluruh matan dan terjemahan masih diperlukan.",
    ),
    106: (
        "PDF hlm. 103 menyebut Musa gagah, tetapi catatan kaki pada halaman yang sama menjelaskan kata Arabnya sebagai kurus.",
        "Ikuti terjemahan PDF di aplikasi; catat pertentangan internal PDF. Audit matan Arab masih diperlukan.",
    ),
    115: (
        "PDF Arab hlm. 111 mencetak بالجسم sedangkan riwayat Bukhari mencetak بالجسر; terjemahan PDF hlm. 112–113 melewati tahap setengah dinar yang ada dalam Arab.",
        "Ikuti kedua redaksi PDF di aplikasi; catat perbedaan. Narasi panjang sudah disalin ulang; audit akhir kata, tanda baca, Arab, dan harakat masih diperlukan.",
    ),
}


def sha256(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def content_entries():
    source = CONTENT.read_text(encoding="utf-8")
    data = json.loads(source[source.index("=") + 1 :].strip().removesuffix(";"))
    entries = [
        entry
        for chapter in data["chapters"]
        if chapter["id"] == "002"
        for entry in chapter["entries"]
        if entry["kind"] == "hadith"
    ]
    if len(entries) != 129 or {entry["number"] for entry in entries} != set(range(5, 134)):
        raise RuntimeError("Kitab Iman harus memuat hadis nomor 5–133 tepat sekali.")
    return entries


def pdf_digest():
    if not PDF.is_file():
        raise FileNotFoundError(PDF)
    digest = hashlib.sha256()
    with PDF.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest().upper()


def normalized(value):
    value = unicodedata.normalize("NFKC", value).casefold()
    value = re.sub(r"(?<=\w)-\s+(?=\w)", "", value)
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", value)).strip()


def load_pdf_pages():
    if not PDF.is_file():
        raise FileNotFoundError(PDF)
    if not Path(PDFTOTEXT).is_file():
        raise FileNotFoundError(f"pdftotext tidak ditemukan: {PDFTOTEXT}")
    with tempfile.NamedTemporaryFile(suffix=".txt", delete=False) as output:
        output_path = Path(output.name)
    try:
        subprocess.run(
            [PDFTOTEXT, "-raw", "-enc", "UTF-8", str(PDF), str(output_path)],
            check=True,
        )
        return output_path.read_text(encoding="utf-8").split("\f")
    finally:
        output_path.unlink(missing_ok=True)


def printed_pages(pages):
    found = {}
    for index in range(44, 128):
        for line in pages[index].splitlines():
            if "HAD" not in line.upper():
                continue
            match = MARKER.search(line)
            if match:
                number = int(match.group(1))
                if 5 <= number <= 133:
                    found[number] = index + 1
    if sorted(found) != [number for number in range(5, 134) if number not in (19, 111)]:
        raise RuntimeError("Penanda nomor hadis dalam PDF berubah; pemetaan perlu diperiksa.")
    found[19] = 54
    found[111] = found[110]
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="gagal jika ada hadis yang belum dinyatakan identik secara visual")
    args = parser.parse_args()
    actual_pdf_sha256 = pdf_digest()
    if actual_pdf_sha256 != PDF_SHA256:
        raise RuntimeError("Hash PDF berubah. Audit halaman dan temuan harus diperiksa ulang.")
    entries = content_entries()
    if args.check:
        with REPORT.open(encoding="utf-8-sig", newline="") as file:
            rows = list(csv.DictReader(file))
        by_number = {int(row["number"]): row for row in rows}
        pending = [
            entry["number"]
            for entry in entries
            if (row := by_number.get(entry["number"])) is None
            or row["arabic_status"] != "identik (visual)"
            or row["translation_status"] != "identik (visual)"
            or row.get("arabic_sha256") != sha256(entry["arabic"])
            or row.get("translation_sha256") != sha256(entry["translation"])
            or row.get("pdf_sha256") != actual_pdf_sha256
            or not row.get("reviewed_by")
            or not row.get("visual_evidence")
        ]
        if len(rows) != 129 or pending:
            print(f"Audit belum lengkap: {len(pending)} dari 129 hadis belum identik Arab dan terjemahan.")
            print("Nomor yang belum selesai:", pending)
            sys.exit(1)
        print("Audit lengkap: 129 hadis identik Arab dan terjemahan.")
        return

    pages = load_pdf_pages()
    page_by_number = printed_pages(pages)
    previous = {}
    if REPORT.exists():
        with REPORT.open(encoding="utf-8-sig", newline="") as file:
            previous = {int(row["number"]): row for row in csv.DictReader(file)}
    rows = []
    for entry in entries:
        number = entry["number"]
        first = page_by_number[number]
        next_page = page_by_number.get(number + 1, 128)
        last = max(first, next_page)
        pdf_text = " ".join(pages[first - 1 : last])
        score = fuzz.partial_ratio(normalized(entry["translation"]), normalized(pdf_text))
        old = previous.get(number, {})
        arabic_sha256 = sha256(entry["arabic"])
        translation_sha256 = sha256(entry["translation"])
        rows.append(
            {
                "number": number,
                "pdf_pages": str(first) if first == last else f"{first}-{last}",
                "translation_source": entry["translationSource"],
                "ocr_similarity_pct": f"{score:.1f}",
                "arabic_sha256": arabic_sha256,
                "translation_sha256": translation_sha256,
                "pdf_sha256": actual_pdf_sha256,
                "arabic_status": old.get("arabic_status") if old.get("arabic_sha256") == arabic_sha256 else "perlu pemeriksaan visual",
                "translation_status": old.get("translation_status") if old.get("translation_sha256") == translation_sha256 else "perlu pemeriksaan visual",
                "reviewed_by": old.get("reviewed_by") if old.get("arabic_sha256") == arabic_sha256 and old.get("translation_sha256") == translation_sha256 else "",
                "visual_evidence": old.get("visual_evidence") if old.get("arabic_sha256") == arabic_sha256 and old.get("translation_sha256") == translation_sha256 else "",
                "difference": KNOWN_FINDINGS.get(number, (old.get("difference") or "", ""))[0],
                "action": KNOWN_FINDINGS.get(number, ("", old.get("action") or ""))[1],
            }
        )

    REPORT.parent.mkdir(parents=True, exist_ok=True)
    with REPORT.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    print(f"{len(rows)} hadis dipetakan ke PDF; antrean pemeriksaan: {REPORT}")
    print("Kecocokan OCR terendah:", [(row["number"], row["ocr_similarity_pct"]) for row in sorted(rows, key=lambda row: float(row["ocr_similarity_pct"]))[:12]])


if __name__ == "__main__":
    main()
