# Audit Bab 5: Kitab As-Shalaah (Shalat) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `005` (Bab 5 pada aplikasi / Bab 4 "Shalat" pada cetakan PDF): 85 hadis bernomor 213–297. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 161–200, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 40 halaman PDF (161–200) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 85 hadis (213–297). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–18) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-05-shalat-verification.csv).

## Perubahan aplikasi

- **Perbaikan 2 nomor hadis kosong (`null`)** melalui `data/verified/005-number-overrides.json`:
  - `005.htm:26` → `228` (sebelumnya `"228 Abu Humaid ..."` tanpa titik/kurung)
  - `005.htm:116` → `292` (sebelumnya `"292-   A'isyah ..."` memakai tanda hubung)
  - Kini urutan nomor hadis kitab `005` utuh dan berurutan 213–297 tanpa nomor kosong atau duplikat.
- **48 terjemahan HTML** diganti dengan penyalinan visual dari PDF beserta sitasi lengkap dan pemisah paragraf; 37 terjemahan PDF lama diperiksa ulang dan dibersihkan dari artefak OCR. Kini 85/85 hadis kitab `005` berlabel sumber PDF.
- **Pemulihan teks yang hilang/rusak pada OCR**:
  - Hadis 222 (hlm. 165), 264 (hlm. 188), dan 297 (hlm. 199–200): sebelumnya OCR rusak total menjadi karakter acak/terpotong di halaman 199; kini disalin penuh dari gambar PNG termasuk lanjutan hadis 297 pada halaman 200.
  - Hadis 227 (`Abdurrahman bin Abi Laila meriwayatkan,`), 261 (`Jabir bin Samurah berkata, "Penduduk Kufah..."`), dan 266 (`Jabir bin Abdullah meriwayatkan bahwa`): awal narasi yang terpotong pada ekstraktor OCR dipulihkan penuh.
- **Pembersihan kontaminasi catatan kaki & artefak OCR**: catatan kaki 1–18 dipisahkan (termasuk kontaminasi catatan kaki 7 pada hadis 248 dan catatan kaki 10–11 pada hadis 269); artefak OCR seperti `Abu Duhaifah` → `Abu Juhaifah` (280–281), `Rasuiullah`/`Rasuluilah`, `"Dika`/`"Dangan`, `jg`/`$3`/`^`, dan `Sujuddi`/`Saatrukuk` dibersihkan.
- **19 hadis (20 koreksi) Arab HTML sesuai cetak PDF** (`data/verified/005-pdf-arabic-corrections.json`):
  - 213: `أَوَلاً تَبْعَثُونَ` → `أَوَلاَ تَبْعَثُونَ` (hlm. 161)
  - 221: `حُصَيْنِ` → `حُصَيْنٍ` (hlm. 164)
  - 225: `الصَّلاَةَ ب الْحَمْدُ` → `الصَّلاَةَ بِ الْحَمْدُ` (hlm. 166)
  - 226: `إِنَّ اللهَ هَوَ السَّلاَمُ` → `إِنَّ اللهَ هُوَ السَّلاَمُ` (hlm. 166)
  - 238: `لَمْ يَسْتَطِعْ أَنْ يُصَلِّي بِالنَّاسِ` → `لَمْ يَسْتَطِعْ أَنْ يُصَلِّيَ بِالنَّاسِ` (hlm. 173)
  - 239: `عَنْ يَسَارٍ أَبِي بَكْرٍ` → `عَنْ يَسَارِ أَبِي بَكْرٍ` (hlm. 174)
  - 240: `وَصَحْبَهُ` → `وَصَحِبَهُ` (hlm. 175)
  - 243: `أَنْ يُصَلِّي بَيْنَ يَدَيْ` → `أَنْ يُصَلِّيَ بَيْنَ يَدَيْ` dan `فِي صَلاَتِهَ` → `فِي صَلاَتِهِ` (hlm. 177)
  - 248: `سَوُّوا صَفُوفَكمْ` → `سَوُّوا صُفُوفَكُمْ` (hlm. 179)
  - 249: `أَقِيمُو الصُّفُوفَ` → `أَقِيمُوا الصُّفُوفَ` (hlm. 179, memulihkan alif fariqah yang hilang)
  - 256: `حديث ابْنِ عَبَّاسِ` → `حديث ابْنِ عَبَّاسٍ` (hlm. 181)
  - 259: `وَإِنِّمَا أُوحِيَ` → `وَإِنَّمَا أُوحِيَ` (hlm. 184)
  - 261: `رُوَاةِ هذَا الْحَدِيثَ` → `رُوَاةِ هذَا الْحَدِيثِ` (hlm. 186)
  - 266: `فَزَعَمْ أَنِّي` → `فَزَعَمَ أَنِّي` (hlm. 188)
  - 275: `يَتَأَوَلُ الْقُرْآنَ` → `يَتَأَوَّلُ الْقُرْآنَ` (hlm. 192)
  - 278: `فَيُصَلي إِلَيْهَا` → `فَيُصَلِّي إِلَيْهَا` (hlm. 193)
  - 282: `ذلِكَ عَلَيَ` → `ذلِكَ عَلَيَّ` (hlm. 194)
  - 283: `فَلْيَدْفَعُهُ` → `فَلْيَدْفَعْهُ` (hlm. 195)
  - 285: `بَيْنَ مُصَلَّي رَسُولِ اللهِ` → `بَيْنَ مُصَلَّى رَسُولِ اللهِ` (hlm. 196)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 214 | 161–162 | Cetakan PDF menulis salah ketik `Nahrani` (seharusnya Nasrani). |
| 218 | 163 | Cetakan PDF menulis `Hadits Malikk bin al-Huwairits`. |
| 221 | 164 | Cetakan PDF menulis `Sunguh` (kurang satu huruf `g`). |
| 225 | 166 | Sitasi Indonesia mencetak nomor bab `(116)`, sedangkan sitasi Arab mencetak `89 باب ما يقول بعد التكبير`. |
| 226 | 166–167 | Cetakan PDF menulis `(taasyahud)`. |
| 227–228 | 167–168 | Cetakan PDF menulis `Engkah` pada bagian akhir shalawat (seharusnya `Engkau`). |
| 245 | 178 | Sitasi Indonesia tidak mencantumkan nomor kitab (`Kitab: "Shalat", Bab: ... (40)`). |
| 260 | 185 | Sitasi Arab mencetak `19 كتاب الأذان` (seharusnya `10`), dan cetakan Indonesia menulis `memendekkakan`. |
| 261 | 185–187 | Cetakan PDF menulis `menayakan` (kurang `n`). |
| 263 | 187–188 | Cetakan PDF menulis `Ummmu Fadhl`. |
| 274 | 191–192 | Cetakan PDF merapatkan `Nabi ﷺmeletakkankeningnyadiatastanah.`; spasi dipulihkan pada aplikasi. |
| 281 | 193–194 | Cetakan PDF menulis `mendapatkanya` (kurang satu `n`). |
| 283 | 195 | Cetakan PDF merapatkan judul `Hadits Abu Sa'i Al-KhudriAbu Shalih`; spasi/titik dipulihkan (`Hadits Abu Sa'i Al-Khudri. Abu Shalih`) dengan tetap mempertahankan ejaan `Sa'i` cetakan PDF. |
| 284 | 195–196 | Cetakan PDF menulis salah ketik `depat` (seharusnya `depan`), serta menerjemahkan `أَرْبَعِينَ` menjadi `40 tahun` pada matan sementara kotak *Penjelasan* menerjemahkannya `empatpuluh (hari)`. |
| 297 | 199–200 | Sitasi Indonesia mencetak nomor bab `(4)`, sedangkan sitasi Arab mencetak `3 باب عقد الإزار على القفا في الصلاة`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/005-pdf-translations.json`, koreksi nomor di `data/verified/005-number-overrides.json`, koreksi Arab di `data/verified/005-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/005-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
