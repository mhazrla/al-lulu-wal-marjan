# Audit Bab 51 (`051.htm` — Kitab Sifat Orang Munafiq dan Hukum Mereka) vs PDF

- **Cakupan**: Hadis **1765–1796** (32 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1173–1197** (hlm. 1198 kosong; seluruh halaman dirender PNG dan diperiksa visual).
- **Artefak terverifikasi**:
  - `data/verified/051-pdf-translations.json` (32/32 hadis)
  - `data/verified/051-number-overrides.json` (4 perbaikan nomor kosong: `051.htm:23` → 1782, `051.htm:27` → 1784, `051.htm:28` → 1785, `051.htm:38` → 1791)
  - `data/verified/051-pdf-arabic-corrections.json` (hadis 1771: `امْرٍىءٍ` → `امْرِئٍ`)
  - `data/verified/051-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-51-munafiq-verification.csv`

## Catatan Audit Visual PDF (Halaman 1173–1197)

- 4 nomor kosong pada sumber HTML dipulihkan lewat `051-number-overrides.json`, sehingga urutan nomor hadis utuh dan berurutan 1765–1796.
- Koreksi Arab HTML pada hadis **1771** (`امْرٍىءٍ` → `امْرِئٍ`) sesuai cetak PDF hlm. 1177.
- Catatan kaki 3–10 dan 12 (H1766, H1773, H1774, H1787, H1788, H1791, H1796) dibersihkan dari matan.
- Kekhasan cetak PDF yang dipertahankan apa adanya: typo cetak `hahwa` (H1771 hlm. 1178), sitasi Kitab `"Tafsir" (92)` sementara Arab mencetak `65` (H1773), tanda aksen kubur `Al-Isrâ`: 85))` (H1780 hlm. 1186), serta tanda kutip ganjil dan kurung tutup ganda bawaan cetak pada H1767, H1768, H1769, H1773, dan H1792.
