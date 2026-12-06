# Audit Bab 39: Kitab Tuntunan Adab (Tata Tertib) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `039` (Bab 39 "Kitab Tuntunan Adab (Tata Tertib)"; tercetak sebagai "BAB 40 ADAB" pada PDF): **16 hadis** bernomor **1380–1395**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **861–869** (9 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 9 halaman cetak PDF (861–869) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 16 hadis (1380–1395). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-39-adab-verification.csv).

## Perubahan aplikasi

- **16 terjemahan PDF terverifikasi visual penuh** (`data/verified/039-pdf-translations.json`).
- **1 pemulihan nomor hadis kosong HTML** (`data/verified/039-number-overrides.json`): `039.htm:15` (`139U.`) → `1390`.
- **Perbaikan pertukaran sel Indonesia di `tools/build.mjs`** (`039.htm` baris 6/8 judul subbab dan baris 7/9 hadis `1384`/`1385` yang tertukar antara kolom Arab dan Indonesia).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `039` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1381, 1385, 1390 | 862, 863, 866 | Cetakan PDF memuat kurung tutup ganda pada keterangan dalam tanda kurung (mis. `(orang yang membagi-bagi))`, `(burung pipitnya))`). |
| 1386, 1389, 1392–1394 | 864–868 | Terjemahan PDF mencetak beberapa penyebutan `Nabi`/`Rasulullah` tanpa simbol `ﷺ`. |
| 1390 | 866 | Sitasi bab PDF mencetak salah ketik `mepunyai` (seharusnya `mempunyai`). |
| 1393 | 868 | Sitasi PDF mencetak kitab `"Diyat" (77)` (seharusnya `87`) baik pada Arab maupun Indonesia. |
| 1395 | 869 | Sitasi Arab mencetak kitab `٨٧` (*Ad-Diyat*) sedangkan Indonesia mencetak `(77)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/039-pdf-translations.json`, pemulihan nomor di `data/verified/039-number-overrides.json`, dan sidik SHA-256 per hadis di `data/verified/039-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
