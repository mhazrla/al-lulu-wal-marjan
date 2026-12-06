# Audit Bab 52 (`052.htm` — Kitab Penduduk Surga dan Kenikmatannya) vs PDF

- **Cakupan**: Hadis **1797–1828** (32 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1199–1218** (20 halaman dirender PNG dan diperiksa visual).
- **Artefak terverifikasi**:
  - `data/verified/052-pdf-translations.json` (32/32 hadis)
  - `data/verified/052-number-overrides.json` (4 perbaikan nomor kosong: `052.htm:2` → 1798, `052.htm:5` → 1800, `052.htm:10` → 1803, `052.htm:11` → 1804)
  - `data/verified/052-pdf-arabic-corrections.json` (hadis 1809: 3 koreksi Arab `تَمْتَلِىءُ` → `تَمْتَلِئُ` [2x] dan `يُنْشِىءُ` → `يُنْشِئُ`)
  - `data/verified/052-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-52-surga-verification.csv`

## Catatan Audit Visual PDF (Halaman 1199–1218)

- 4 nomor kosong pada sumber HTML dipulihkan lewat `052-number-overrides.json`, sehingga seluruh 32 hadis urut 1797–1828.
- 3 kata Arab pada hadis **1809** dikoreksi dari bentuk `ىء` ke `ئ` sesuai cetak PDF hlm. 1206.
- Catatan kaki 3 (H1827) dan 4 (H1828) pada hlm. 1218 dibersihkan dari matan.
- Kekhasan cetak PDF yang dipertahankan apa adanya: sitasi `Surat: Qaaf (5)` (H1809 hlm. 1206) dan tanda kutip ganjil bawaan cetak pada H1803 (hlm. 1202) serta H1826 (hlm. 1217).
