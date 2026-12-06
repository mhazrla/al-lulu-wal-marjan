# Audit Bab 35: Kitab Memburu dan Menyembelih Binatang Yang Dapat Dimakan (Halal) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `035` (Bab 35 "Kitab Memburu dan Menyembelih Binatang Yang Dapat Dimakan (Halal)"; tercetak sebagai "BAB 36 BERBURU, SEMBELIHAN, DAN HEWAN YANG BOLEH DIMAKAN" pada PDF): **26 hadis** bernomor **1254–1279**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **787–800** (14 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 14 halaman cetak PDF (787–800) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 26 hadis (1254–1279). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-35-berburu-verification.csv).

## Perubahan aplikasi

- **26 terjemahan PDF terverifikasi visual penuh** (`data/verified/035-pdf-translations.json`).
- **5 pemulihan nomor hadis kosong HTML** (`data/verified/035-number-overrides.json`): `035.htm:4` → `1256`, `035.htm:7` → `1259`, `035.htm:27` → `1274`, `035.htm:29` → `1275`, `035.htm:36` → `1279`.
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `035` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1271 | 795 | Sitasi Arab mencetak bab `٣٣` sedangkan Indonesia mencetak `(28)`. |
| 1274, 1275, 1276 | 797–798 | Sitasi Arab mencetak kitab `٥١` (*Al-Hibah*) sedangkan Indonesia mencetak `"Hadiah" (72)`. |
| 1277 | 798–799 | Sitasi Arab mencetak bab `٥` sedangkan Indonesia mencetak `(28)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/035-pdf-translations.json`, pemulihan nomor di `data/verified/035-number-overrides.json`, dan sidik SHA-256 per hadis di `data/verified/035-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
