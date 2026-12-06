# Audit Bab 53 (`053.htm` — Kitab Tanda-Tanda Hari Kiamat dan Berbagai Fitnah) vs PDF

- **Cakupan**: Hadis **1829–1864** (36 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1219–1239** (21 halaman dirender PNG dan diperiksa visual penuh satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/053-pdf-translations.json` (36/36 hadis)
  - `data/verified/053-number-overrides.json` (6 perbaikan nomor: `053.htm:28` [4845.] → 1845, `053.htm:32` [1834.] → 1849, `053.htm:33` [1835.] → 1850, `053.htm:44` [L858.] → 1858, `053.htm:50` → 1861, `053.htm:51` → 1862)
  - `data/verified/053-pdf-arabic-corrections.json` (4 hadis / 7 koreksi Arab sesuai cetak PDF)
  - `data/verified/053-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-53-kiamat-verification.csv`

## Perubahan & Koreksi Arab

- Seluruh 6 anomali penomoran pada `053.htm` (nomor salah `4845.`, nomor duplikat `1834.`/`1835.`, OCR `L858.`, dan 2 baris tanpa nomor) diperbaiki lewat `053-number-overrides.json`.
- Koreksi Arab sesuai gambar PNG PDF:
  - **1847** (hlm. 1229): `وَلَتُقْسَمَنَّ كُنَوزُهُمَا` → `وَلَتُقْسَمَنَّ كُنُوزُهُمَا` (dammah pada nun).
  - **1849** (hlm. 1230): `فَتسَلَّطُونَ` → `فَتُسَلَّطُونَ` (dammah pada ta).
  - **1851** (hlm. 1231): `مَاَذَا تَرَى` → `مَاذَا تَرَى` dan `فَلَنْ تَعْدُو قَدْرَكَ` → `فَلَنْ تَعْدُوَ قَدْرَكَ`.
  - **1858** (hlm. 1236): `حدِيثًا` → `حَدِيثًا`, `أَنْ يَدْخُلُ نِقَابِ الْمَدِينَةِ` → `أَنْ يَدْخُلَ نِقَابَ الْمَدِينَةِ`, dan `فَيَقُولُون:` → `فَيَقُولُونَ:`.
- Catatan kaki 1–5 (H1833, H1847, H1851, H1854, H1864) dan kotak *Penjelasan* dipisahkan bersih dari matan hadis.

## Ketidaksesuaian & Kekhasan Cetakan PDF (Dipertahankan & Dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1830 | 1220 | Cetakan PDF menutup kalimat kedua dengan tanda kutip ganda tanpa kutip pembuka (`... ibu jari."`). |
| 1834 | 1223 | Sitasi Indonesia mencetak `Kitab: "Iman" (61)`, sedangkan sitasi Arab mencetak `2 كتاب الإيمان`. |
| 1848 | 1230 | **Ketidaksesuaian perawi:** Terjemahan PDF mencetak `Abu Hurairah berkata`, sedangkan matan Arab dan tajuk mencetak `جَابِرِ بْنِ سَمُرَةَ` (`Jabir bin Samurah`). PDF juga mencetak typo `Kiasar` dan `""Telah dihalalkan`. |
| 1851 | 1231 | Cetakan Arab PDF salah mencetak nomor hadis `١٤٥١-` (seharusnya `١٨٥١-` seperti tajuk `HADITS KE-1851`). |
| 1856 | 1235 | Cetakan PDF menulis typo `besabda`. |
| 1857 | 1236 | Cetakan PDF menulis typo `dikatakanya` dan `nereka`. |
| 1858 | 1237 | Terjemahan PDF mencetak `Demi Allah, hari aku tidak akan lebih waspada` (tanpa kata `ini`). |
| 1864 | 1239 | **Penghilangan kalimat:** Terjemahan PDF melewati pertanyaan ketiga (`"Empat puluh tahun?" Abu Hurairah menjawab, "Aku tidak berkata begitu."`) meskipun lafaz `أَرْبَعُونَ سَنَةً قَالَ: أَبَيْتُ` tercantum pada matan Arab. |
