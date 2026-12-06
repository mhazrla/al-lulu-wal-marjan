# Audit Bab 10: Kitab Shalat Istisqaa' (Minta Hujan) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `010` (Bab 10 pada aplikasi / Bab 9 "Shalat Istisqa'" pada cetakan PDF): 5 hadis bernomor 515–519. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 303–306, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 4 halaman cetak PDF (303–306) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 5 hadis (515–519). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-10-istisqa-verification.csv).

## Perubahan aplikasi

- **Perbaikan 1 nomor hadis kosong (`null`)** melalui `data/verified/010-number-overrides.json`:
  - `010.htm:3` → `516` (sebelumnya `"S16. Anas ..."` salah OCR huruf `S` alih-alih angka `5`).
  - Kini urutan nomor hadis kitab `010` utuh dan berurutan 515–519.
- **4 terjemahan HTML** (516–519) diganti dengan penyalinan visual penuh dari PDF; 1 terjemahan PDF lama (515) dibersihkan dari artefak OCR (`OS)` → `(15)` dan `Istisqd` → `Istisqa'`). Kini 5/5 hadis kitab `010` berlabel sumber PDF.
- **1 koreksi Arab HTML sesuai cetak PDF (`data/verified/010-pdf-arabic-corrections.json`)**:
  - 517: `يَجِىءْ` → `يَجِيءْ` (hlm. 304)

## Ketidaksesuaian yang tercetak pada PDF (dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 519 | 305 | Teks Arab cetak PDF menulis `ابْنِ عَبَّاسٍ رَضِيَ اللهُ عَنْهَا` (salah jenis kelamin `عَنْهَا` pada cetakan PDF; teks Arab aplikasi tidak memuat honorifik tersebut sehingga bebas dari kekeliruan ini). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/010-pdf-translations.json`, koreksi nomor di `data/verified/010-number-overrides.json`, koreksi Arab di `data/verified/010-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/010-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
