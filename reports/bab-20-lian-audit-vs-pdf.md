# Audit Bab 20: Kitab Li'an terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `020` (Bab 20 "Li'an"): **6 hadis** bernomor **952–957**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **573–578** (6 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 6 halaman cetak PDF (573–578; hlm. 578 kosong pembatas bab) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 6 hadis (952–957). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Tidak ditemukan kesalahan huruf/kata Arab yang perlu dikoreksi pada HTML sumber `020.htm`. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-20-lian-verification.csv).

## Perubahan aplikasi

- **1 perbaikan nomor hadis (`data/verified/020-number-overrides.json`)**:
  - `020.htm:3` (`954 lbnu Umar...` tanpa titik) → `954`
- **6 terjemahan PDF terverifikasi visual penuh** (`data/verified/020-pdf-translations.json`): 1 menggantikan teks HTML (954) dan 5 membersihkan impor PDF lama (merapikan artefak OCR serta tanda hubung nyasar `sampai- terdengar` → `sampai terdengar` pada hadis 956).

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 955 | 575 | Cetakan PDF mencetak `خَذْلاً` (dzal), sedangkan HTML/Shahih Bukhari mencetak `خَدْلاً` (dal, dipertahankan). |
| 956 | 576 | Sitasi Arab mencetak bab `٢٠` (20), sedangkan sitasi Indonesia mencetak `(35)`. |
| 957 | 577 | Sitasi Arab mencetak bab `٢٦` (26), sedangkan sitasi Indonesia mencetak `(35)`. |

## Bukti & pemeriksaan ulang

- Nomor hadis disimpan di `data/verified/020-number-overrides.json`, terjemahan di `data/verified/020-pdf-translations.json`, dan sidik SHA-256 per hadis di `data/verified/020-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
