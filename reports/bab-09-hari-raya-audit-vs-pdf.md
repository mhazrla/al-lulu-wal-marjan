# Audit Bab 9: Kitab Shalat Dua Hari Raya terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `009` (Bab 9 pada aplikasi / Bab 8 "Shalat Dua Hari Raya" pada cetakan PDF): 10 hadis bernomor 505–514. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 297–302, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 6 halaman cetak PDF (297–302) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 10 hadis (505–514). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-09-hari-raya-verification.csv).

## Perubahan aplikasi

- **9 terjemahan HTML** (505–510, 512–514) diganti dengan penyalinan visual penuh dari PDF beserta sitasi lengkap dan pemisah paragraf; 1 terjemahan PDF lama (511) diperiksa ulang dan dipisahkan paragrafnya sesuai cetak PDF. Kini 10/10 hadis kitab `009` berlabel sumber PDF dan berurutan 505–514 tanpa nomor kosong/duplikat.
- **4 hadis (6 koreksi) Arab HTML sesuai cetak PDF (`data/verified/009-pdf-arabic-corrections.json`)**:
  - 505: `ثَمَّ يُخْطَبُ` → `ثُمَّ يُخْطَبُ`, `عَلَى ذلِكِ` → `عَلَى ذلِكَ`, `لَكُنَّ فِدَاءً` → `لَكُنَّ فِدَاءَ` (hlm. 297)
  - 510: `الْمَديِنةِ` → `الْمَدِينَةِ` (hlm. 299)
  - 512: `وَعِنْدَي` → `وَعِنْدِي` (hlm. 300)
  - 513: `فَخَرَجَتَاوَكَانَ` → `فَخَرَجَتَا وَكَانَ` (hlm. 301, memulihkan spasi hilang)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 510 | 299 | Cetakan PDF menulis salah ketik `Idul Firi` (kurang huruf `t`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/009-pdf-translations.json`, koreksi Arab di `data/verified/009-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/009-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
