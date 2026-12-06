# Audit Bab 30: Kitab Hudud (Hukum Atas Kejahatan) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `030` (Bab 30 "Kitab Hudud (Hukum Atas Kejahatan)"): **16 hadis** bernomor **1097–1112**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **667–677** (11 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 11 halaman cetak PDF (667–677) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 16 hadis (1097–1112). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-30-hudud-verification.csv).

## Perubahan aplikasi

- **16 terjemahan PDF terverifikasi visual penuh** (`data/verified/030-pdf-translations.json`).
- 1 perbaikan nomor kosong (`data/verified/030-number-overrides.json`): `030.htm:6` → `1100`.
- **3 hadis (3 koreksi) Arab HTML sesuai cetak PDF (`data/verified/030-pdf-arabic-corrections.json`)**:
  - **1103**: `الْمِائَةَ وَالْخَادِمُ` → `الْمِائَةُ وَالْخَادِمُ`.
  - **1109**: `لاِقِيمَ` → `لِأُقِيمَ`.
  - **1111**: `تَأْتَوا` → `تَأْتُوا`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1100 | 668 | Terjemahan PDF mencetak `Fathimah binti Muhamamd` (salah ketik dari `Muhammad`). |
| 1110 | 675 | Judul cetakan PDF salah cetak `HADITS KE-110` (seharusnya `1110`; angka Arab mencetak `١١١٠`). |
| 1112 | 676 | Sitasi Arab PDF tidak mencantumkan nomor kitab Zakat (`24`), sedangkan sitasi Indonesia mencetak `Kitab: "Zakat" (86)` (terbawa nomor kitab Hudud). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/030-pdf-translations.json`, koreksi Arab di `data/verified/030-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/030-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
