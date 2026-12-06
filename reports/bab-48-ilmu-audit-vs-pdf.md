# Audit Bab 48 (`048.htm` — Kitab Ilmu) vs PDF

- **Cakupan**: Hadis **1705–1712** (8 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1097–1102** (6 halaman dirender PNG dan diperiksa visual satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/048-pdf-translations.json` (8/8 hadis)
  - `data/verified/048-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-48-ilmu-verification.csv`

## Catatan Audit Visual PDF (Halaman 1097–1102)

- Seluruh 8 nomor hadis dan matan Arab pada `048.htm` sudah urut (1705–1712) tanpa override nomor, tanpa pertukaran baris, dan tanpa salah cetak Arab.
- Catatan kaki 1 + teks kaki hlm. 1101 yang bocor ke badan H1711 dibersihkan; kebocoran OCR Arab pada H1706 dan angka judul bab pada H1705 dibersihkan; 2 paragraf pada H1705 dipulihkan.
