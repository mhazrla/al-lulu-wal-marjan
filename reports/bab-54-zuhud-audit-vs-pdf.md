# Audit Bab 54 (`054.htm` — Kitab Zuhud, Kelunakan, Tawadhu', Kesederhanaan) vs PDF

- **Cakupan**: Hadis **1865–1892** (28 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1240–1260** (21 halaman dirender PNG dan diperiksa visual penuh satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/054-pdf-translations.json` (28/28 hadis)
  - `data/verified/054-number-overrides.json` (3 perbaikan nomor kosong: `054.htm:1` [tanpa titik] → 1865, `054.htm:20` [I880] → 1880, `054.htm:31` [1886-] → 1886)
  - `data/verified/054-pdf-arabic-corrections.json` (9 hadis / 19 koreksi Arab sesuai cetak PDF)
  - `data/verified/054-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-54-zuhud-verification.csv`

## Perubahan & Koreksi Arab

- 3 nomor hadis kosong/rusak pada `054.htm` dipulihkan lewat `054-number-overrides.json`, sehingga urutan hadis utuh 1865–1892.
- 14 terjemahan yang sebelumnya berasal dari HTML diganti penyalinan bersih dari gambar PNG PDF (termasuk kisah panjang **1868** dan **1892** dengan pemisah paragraf penuh). Catatan kaki 6 (H1867) dan 7 (H1885) dibersihkan dari matan.
- Koreksi Arab sesuai gambar PNG PDF:
  - **1866** (hlm. 1240): `أَظُنُّكُم` → `أَظُنُّكُمْ`, `فَأَبْشِروا وَأَمِّلوا` → `فَأَبْشِرُوا وَأَمِّلُوا`, `أَخْشى` → `أَخْشَى`, `قَبلَكُمْ` → `قَبْلَكُمْ`.
  - **1868** (hlm. 1242–1243): `فَقَالَ:أيُّ الماَلِ` → `فَقَالَ: أَيُّ الْمَالِ`, `يُبَارَك لَكَ` → `يُبَارَكْ لَكَ`, `فَأُنْتِجن هذَانِ` → `فَأُنْتِجَ هذَانِ` (salah huruf `ن` pada HTML), `وِلِهذَا وَادٍ` → `وَلِهذَا وَادٍ`, `الْيَوْمَ إلا` → `الْيَوْمَ إِلاَّ`.
  - **1873** (hlm. 1247): `نَار` → `نَارٌ`, `يَا خَالةُ` → `يَا خَالَةُ`.
  - **1876** (hlm. 1249): `فإِنْ لَمْ` → `فَإِنْ لَمْ`.
  - **1877** (hlm. 1250): `الَّتِي كَانَ تَرِدُهَا` → `الَّتِي كَانَتْ تَرِدُهَا` (ta ta'nits yang hilang di HTML).
  - **1878** (hlm. 1250): `قَالَ: قَالَ: النَّبِيُّ` → `قَالَ: قَالَ النَّبِيُّ` (titik dua ganda).
  - **1883** (hlm. 1253): `الْمُجَاهِرينَ` → `الْمُجَاهِرِينَ`.
  - **1886** (hlm. 1255): `الْفَارَ` → `الْفَأْرَ`.
  - **1892** (hlm. 1258): `الطَّريقُ` → `الطَّرِيقُ`, `تَاتِ` → `تَأْتِ`, `بَغَنَمِهِ` → `بِغَنَمِهِ`, `قلْتُ:` → `قُلْتُ:`.
- Kekhasan cetak PDF yang dipertahankan: tanda kutip asimetris bawaan cetak pada H1877 (hlm. 1250), H1889 (hlm. 1257), dan H1891 (hlm. 1258).
