# Audit Bab 15: Kitab I'tikaf terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `015` (Bab 15 pada aplikasi / Bab 14 "I'tikaf" pada cetakan PDF): 4 hadis bernomor 727–730. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 431–432, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 2 halaman cetak PDF (431–432) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 4 hadis (727–730). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-15-itikaf-verification.csv).

## Perubahan aplikasi

- **4 terjemahan PDF lama** diperiksa ulang secara visual penuh terhadap gambar halaman PDF (431–432) dan dibersihkan (termasuk menyalin hadis 728 yang terlewat ekstraksi penanda OCR, memulihkan `ﷺ`, memperbaiki OCR `putri dan Jahsy` → `putri dari Jahsy`, `"Iktikar` → `"Iktikaf"`, `parawanita` → `para wanita` pada 729, pemisahan 2 paragraf pada 729, serta membuang penanda catatan kaki 1 pada 730).
- **Teks Arab**: diperiksa visual terhadap cetak PDF; tidak tampak salah huruf/kata yang perlu dikoreksi pada keempat hadis (727–730).

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 728 | 431 | Terjemahan PDF menutup kalimat dengan tanda kutip penutup (`sepeninggal beliau."`) tanpa tanda kutip pembuka. |
| 729 | 431–432 | Sitasi Arab mencetak nomor bab `٦` (6), sedangkan sitasi Indonesia mencetak `(66)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/015-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/015-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
