# Audit Bab 49 (`049.htm` — Kitab Dzikir, Do'a, Tobat dan Istighfar) vs PDF

- **Cakupan**: Hadis **1713–1745** (33 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1103–1128** (26 halaman dirender PNG dan diperiksa visual satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/049-pdf-translations.json` (33/33 hadis)
  - `data/verified/049-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-49-dzikir-doa-verification.csv`

## Catatan Audit Visual PDF (Halaman 1103–1128)

- Seluruh 33 nomor hadis dan matan Arab pada `049.htm` sudah urut (1713–1745) tanpa override nomor, tanpa pertukaran baris, dan tanpa salah cetak Arab.
- 4 hadis (`1717`, `1736`, `1744` yang sebelumnya keliru mengambil teks H1745 di kandidat, dan `1745`) diekstrak bersih dari `raw.txt` terjangkar halaman; jeda paragraf (termasuk 4 paragraf pada H1722 dan H1745, 2 paragraf pada H1728 dan H1734) serta ligatur `'Azza wa Jalla` pada sitasi H1722 dipulihkan.
- Kekhasan cetak PDF yang dipertahankan apa adanya: `yangn` & sitasi ganda (H1714), bab `(64)` vs Arab `65` (H1725, H1727), pengulangan `pujian serta pujian` (H1726), pengulangan frasa sitasi `baik yang telah aku baik yang telah lalu` (H1737), `30 empat kali, tasbih 30 tiga kali, dan tahmid 30 tiga kali` (H1739), `tegesa-gesa` (H1742), dan `kekayaaan` (H1743).
