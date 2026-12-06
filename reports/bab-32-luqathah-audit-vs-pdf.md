# Audit Bab 32: Kitab Al-Luqathah (Barang Temuan) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `032` (Bab 32 "Kitab Al-Luqathah (Barang Temuan)"): **6 hadis** bernomor **1123–1128**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **686–692** (7 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 7 halaman cetak PDF (686–692) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 6 hadis (1123–1128). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-32-luqathah-verification.csv).

## Perubahan aplikasi

- **6 terjemahan PDF terverifikasi visual penuh** (`data/verified/032-pdf-translations.json`).
- **2 hadis (2 koreksi) Arab HTML sesuai cetak PDF (`data/verified/032-pdf-arabic-corrections.json`)**:
  - **1125**: `امْرِىءٍ` → `امْرِئٍ`.
  - **1126**: `وَمَا جَائِزَتُهَ` → `وَمَا جَائِزَتُهُ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1124 | 688 | Sitasi Arab mencetak bab `١٠` sedangkan Indonesia mencetak `(40)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/032-pdf-translations.json`, koreksi Arab di `data/verified/032-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/032-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
