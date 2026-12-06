# Audit Bab 50 (`050.htm` — Kitab Tobat) vs PDF

- **Cakupan**: Hadis **1746–1764** (19 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1129–1172** (44 halaman dirender PNG dan diperiksa visual).
- **Artefak terverifikasi**:
  - `data/verified/050-pdf-translations.json` (19/19 hadis)
  - `data/verified/050-pdf-arabic-corrections.json` (hadis 1763: 2 koreksi Arab)
  - `data/verified/050-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-50-tobat-verification.csv`

## Catatan Audit Visual PDF (Halaman 1129–1172)

- Seluruh 19 nomor hadis pada `050.htm` sudah urut (1746–1764) tanpa override nomor atau pertukaran baris.
- Koreksi Arab HTML pada `data/verified/050-pdf-arabic-corrections.json`: hadis **1763** (`فَوَطِىءَ` → `فَوَطِئَ`, `امْرِىءٍ` → `امْرِئٍ`) sesuai cetak PDF.
- Hadis panjang **1762** (kisah Ka'ab bin Malik, hlm. 1141–1150) dan **1763** (Hadis Ifki, hlm. 1154–1163) disalin penuh bersih dari cetak PDF dengan pemisah paragraf lengkap serta penghapusan catatan kaki dan kotak *Penjelasan*.
- Kekhasan cetak PDF yang dipertahankan apa adanya: kurung tutup ganda pada H1754 (`tiga kali))'`), H1758 (`(Hûd: 114))` & sitasi `(27))`), H1760 (`ampunan baginya))`), H1762 (tanda kutip ganjil dialog Ka'ab hlm. 1146 & `))`), serta H1763 (`(An-Nûr 11-20))` & `(An-Nûr: 22))`). Catatan kaki 1 (H1754) dan 2 (H1758) dibersihkan dari matan.
