# Audit Bab 40: Kitab Salaam terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `040` (Bab 40 "Kitab Salaam"; tercetak sebagai "BAB 41 SALAM" pada PDF): **15 hadis** bernomor **1396–1410**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **871–880** (10 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 10 halaman cetak PDF (871–880) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 15 hadis (1396–1410). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-40-salaam-verification.csv).

## Perubahan aplikasi

- **15 terjemahan PDF terverifikasi visual penuh** (`data/verified/040-pdf-translations.json`).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `040` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1398–1400 | 872–873 | Cetakan PDF memuat kurung tutup ganda pada keterangan arti salam (mis. `(dan atasmu))`, `(dan semoga atas kalian juga))`). |
| 1402 | 874 | Sitasi PDF mencetak `Surat: Al Ahzab (13) Bab:` (seharusnya surat 33, tanpa tanda koma). |
| 1403 | 874 | Sitasi bab PDF mencetak salah ketik `Serang laki-laki` (seharusnya `Seorang`). |
| 1404 | 875 | Terjemahan PDF mencetak `mengunjungi Rasulullah` tanpa simbol `ﷺ`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/040-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/040-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
