# Audit Bab 55 (`055.htm` — Kitab Tafsir) vs PDF

- **Cakupan**: Hadis **1893–1906** (14 hadis; bab penutup dalam koleksi 1.906 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1261–1269** (halaman 1270–1275 adalah indeks dan halaman penerbit; seluruh halaman dirender PNG dan diperiksa visual penuh).
- **Artefak terverifikasi**:
  - `data/verified/055-pdf-translations.json` (14/14 hadis)
  - `data/verified/055-pdf-arabic-corrections.json` (3 hadis / 6 koreksi Arab sesuai cetak PDF)
  - `data/verified/055-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-55-tafsir-audit-vs-pdf.md`

## Perubahan & Koreksi Arab

- Seluruh 14 hadis pada `055.htm` sudah urut 1893–1906. 10 entri yang masih memakai ekstrak HTML (`1894`, `1895`, `1897`–`1901`, `1904`–`1906`) diganti dengan penyalinan bersih dari gambar PNG PDF; 4 entri OCR sebelumnya (`1893`, `1896`, `1902`, `1903`) dibersihkan dari artefak OCR dan dipulihkan paragrafnya.
- Koreksi Arab sesuai gambar PNG PDF:
  - **1896** (hlm. 1263): `أَنَّه سَأَلَ` → `أَنَّهُ سَأَلَ`, `تُشَارِكهُ` → `تُشَارِكُهُ`, `سِوَاهُنَّقَالَتْ` → `سِوَاهُنَّ قَالَتْ`, `تكُونُ` → `تَكُونُ`.
  - **1900** (hlm. 1265): `إلى` → `إِلَى`.
  - **1904** (hlm. 1268): `بَدْر` → `بَدْرٍ`.
- Catatan kaki 1 (H1893) dan 2 (H1905) dipisahkan dari matan.

## Ketidaksesuaian & Kekhasan Cetakan PDF (Dipertahankan & Dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1893 | 1261 | Sitasi Indonesia mencetak `Kitab: "Para Nabi" (61)`, sedangkan sitasi Arab mencetak `60 كتاب الأنبياء`. |
| 1895 | 1262 | Sitasi Indonesia mencetak `Kitab: "Iman" (61)`, sedangkan sitasi Arab mencetak `2 كتاب الإيمان`. |
| 1896 | 1263–1264 | Sitasi Indonesia mencetak `Kitab: "Kerja Sama" (61)`, sedangkan sitasi Arab mencetak `47 كتاب الشركة`; cetakan PDF memiliki tanda kutip tak seimbang dan tanda aksen kubur `An-Nisâ\``. |
| 1899 | 1265 | Cetakan PDF menulis kutip asimetris dan aksen kubur `An-Nisâ.\``. |
| 1900 | 1266 | Cetakan PDF menutup kutipan ayat dengan tanda kutip ganda `Jahanam."`. |
| 1904 | 1268 | Cetakan PDF memiliki tanda kutip penutup ganjil setelah penutup dialog. |
| 1905 | 1269 | **Perbedaan redaksi bahan khamar & sitasi:** Matan Arab menyebut `الْعِنَبِ وَالتَّمْرِ وَالْحِنْطَةِ وَالشَّعِيرِ وَالْعَسَلِ` (anggur, kurma, gandum, jelai, madu), sedangkan terjemahan PDF mencetak `(perasan) anggur, tamr (minuman dari perasan kurma kering), madu, biji gandum, dan tepung`. Sitasi Indonesia mencetak nomor bab `(74)` sementara Arab mencetak `5`. |
