# Audit Bab 24: Kitab Al-Faraid (Pembagian Waris) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `024` (Bab 24 "Kitab Al-Faraid (Pembagian Waris)"): **4 hadis** bernomor **1041–1044**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **625–627** (3 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 3 halaman cetak PDF (625–627) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 4 hadis (1041–1044). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-24-faraid-verification.csv).

## Perubahan aplikasi

- **4 terjemahan PDF terverifikasi visual penuh** (`data/verified/024-pdf-translations.json`).
- Perbaikan pergeseran judul seksi HTML `024.htm` pada `tools/build.mjs`: judul `BAB: SIAPA YANG MENINGGALKAN HARTA...` dipindahkan dari baris 5 ke baris 7 (`من ترك مالاً فلورثته`) dan baris 5 dipulihkan sesuai cetak PDF hlm. 626.
- **1 hadis (1 koreksi) Arab HTML sesuai cetak PDF (`data/verified/024-pdf-arabic-corrections.json`)**:
  - **1044**: `فَعَلَىَّ` → `فَعَلَيَّ`.

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/024-pdf-translations.json`, koreksi Arab di `data/verified/024-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/024-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
