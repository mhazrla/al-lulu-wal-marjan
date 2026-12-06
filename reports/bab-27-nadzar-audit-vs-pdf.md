# Audit Bab 27: Kitab Nadzar terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `027` (Bab 27 "Kitab Nadzar"): **5 hadis** bernomor **1061–1065**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **641–644** (4 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 4 halaman cetak PDF (641–644) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 5 hadis (1061–1065). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-27-nadzar-verification.csv).

## Perubahan aplikasi

- **5 terjemahan PDF terverifikasi visual penuh** (`data/verified/027-pdf-translations.json`).
- 1 perbaikan nomor kosong (`data/verified/027-number-overrides.json`): `027.htm:4` → `1062`.
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/kata/harakat mencolok yang perlu ditambal terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1064 | 642 | Sitasi Arab mencetak bab `٢٧` sedangkan Indonesia mencetak `(37)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/027-pdf-translations.json`, dan sidik SHA-256 per hadis di `data/verified/027-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
