# Audit Bab 42: Kitab Syi'ir Sajak terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `042` (Bab 42 "Kitab Syi'ir Sajak"; tercetak sebagai "BAB 43 SYAIR" pada PDF): **2 hadis** bernomor **1454–1455**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **907–908** (2 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 2 halaman cetak PDF (907–908) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 2 hadis (1454–1455). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-42-syiir-verification.csv).

## Perubahan aplikasi

- **2 terjemahan PDF terverifikasi visual penuh** (`data/verified/042-pdf-translations.json`).
- **1 hadis (2 koreksi) Arab HTML sesuai cetak PDF (`data/verified/042-pdf-arabic-corrections.json`)**:
  - **1455**: `يَمْتَلِىءَ` → `يَمْتَلِئَ` (2 kemunculan).

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

Tidak ditemukan ketidaksesuaian cetak yang mencolok pada matan atau sitasi `042`.

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/042-pdf-translations.json`, koreksi Arab di `data/verified/042-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/042-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
