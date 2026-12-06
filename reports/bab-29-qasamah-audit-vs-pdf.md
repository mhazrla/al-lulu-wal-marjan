# Audit Bab 29: Kitab Al-Qasamah terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `029` (Bab 29 "Kitab Al-Qasamah"): **12 hadis** bernomor **1085–1096**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **656–666** (11 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 11 halaman cetak PDF (656–666) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 12 hadis (1085–1096). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-29-qasamah-verification.csv).

## Perubahan aplikasi

- **12 terjemahan PDF terverifikasi visual penuh** (`data/verified/029-pdf-translations.json`).
- Perbaikan `splitArabicSource` pada `tools/build.mjs` agar mengenali `اخرجه` tanpa hamzah sehingga sitasi Arab hadis `1089` terpisah bersih ke `sourceCitation`.
- **4 hadis (5 koreksi) Arab HTML sesuai cetak PDF (`data/verified/029-pdf-arabic-corrections.json`)**:
  - **1085**: `عَنْ بُشَيْرٍ بْنِ يَسَارِ` → `عَنْ بُشَيْرِ بْنِ يَسَارٍ`, `أُوْ قَالَ` → `أَوْ قَالَ`.
  - **1086**: `حَدِيثَ أَنَسِ` → `حَدِيثُ أَنَسٍ`.
  - **1091**: `امْرِىءٍ` → `امْرِئٍ`.
  - **1092**: `لاَ ُتقْتَلُ` → `لاَ تُقْتَلُ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1088 | 659–660 | Sitasi Arab mencetak bab `٨` sedangkan Indonesia mencetak `(18)`. |
| 1090 | 661 | Sitasi Indonesia PDF tidak mencantumkan nomor kitab `(65)` setelah `"Tafsir Al-Qur'an"`. |
| 1094 | 663 | Baik HTML maupun PDF mencetak `مَضَرَ` (fathah) dan `يُكُونَ` (dhammah). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/029-pdf-translations.json`, koreksi Arab di `data/verified/029-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/029-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
