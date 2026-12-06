# Audit Bab 26: Kitab Wasiat terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `026` (Bab 26 "Kitab Wasiat"): **9 hadis** bernomor **1052–1060**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **633–640** (8 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 8 halaman cetak PDF (633–640) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 9 hadis (1052–1060). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-26-wasiat-verification.csv).

## Perubahan aplikasi

- **9 terjemahan PDF terverifikasi visual penuh** (`data/verified/026-pdf-translations.json`).
- 2 perbaikan nomor kosong (`data/verified/026-number-overrides.json`): `026.htm:1` → `1052` dan `026.htm:6` → `1055`.
- **2 hadis (2 koreksi) Arab HTML sesuai cetak PDF (`data/verified/026-pdf-arabic-corrections.json`)**:
  - **1052**: `امْرِىءٍ` → `امْرِئٍ`.
  - **1056**: `فَمَا تَامُرُ بِهِ` → `فَمَا تَأْمُرُ بِهِ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1053 | 633–634 | Cetak Arab PDF hlm. 633 melewatkan satu kata `فِي` (`فِي امْرَأَتِكَ`), sedangkan HTML mempertahankan redaksi lengkap `فِي فِي امْرَأَتِكَ` sesuai terjemahan `ke dalam mulut istrimu`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/026-pdf-translations.json`, koreksi Arab di `data/verified/026-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/026-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
