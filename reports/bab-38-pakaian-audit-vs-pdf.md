# Audit Bab 38: Kitab Pakaian dan Perhiasan terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `038` (Bab 38 "Kitab Pakaian dan Perhiasan"; tercetak sebagai "BAB 39 PAKAIAN DAN PERHIASAN" pada PDF): **43 hadis** bernomor **1337–1379**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **839–859** (21 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 21 halaman cetak PDF (839–859) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 43 hadis (1337–1379). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-38-pakaian-verification.csv).

## Perubahan aplikasi

- **43 terjemahan PDF terverifikasi visual penuh** (`data/verified/038-pdf-translations.json`).
- **3 pemulihan nomor hadis kosong HTML** (`data/verified/038-number-overrides.json`): `038.htm:16` → `1347`, `038.htm:47` → `1366`, `038.htm:48` → `1367`.
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `038` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1346 | 843 | Sitasi Arab mencetak bab `٨` sedangkan Indonesia mencetak `(25)`. |
| 1347 | 844 | Terjemahan PDF mencetak salah ketik `penah` (seharusnya `pernah`). |
| 1365 | 850–851 | Sitasi Arab pada PDF tidak mencantumkan nomor bab, sedangkan Indonesia mencantumkan `(91)`. |
| 1366 | 851 | Terjemahan PDF mencetak salah ketik `apa yan telah kuperbuat?` (seharusnya `yang`). |
| 1372 | 854 | Terjemahan PDF mencetak `menemui Nabi.` tanpa simbol `ﷺ`. |
| 1375 | 856 | Sitasi Arab mencetak kitab `٧٨` sedangkan Indonesia mencetak `(77)`. |
| 1377 | 857 | Terjemahan PDF mencetak salah ketik `tingalkanlah` dan sitasi `Surat: Al Hasy (59) Bab:` (kurang huruf `r` dan tanda koma). |
| 1339, 1346, 1372–1374, 1376, 1377 | 840–857 | Cetakan PDF memuat kurung tutup ganda pada keterangan dalam tanda kurung (mis. `(membuang gelas))`, `(Al-Hasyr: 7))`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/038-pdf-translations.json`, pemulihan nomor di `data/verified/038-number-overrides.json`, dan sidik SHA-256 per hadis di `data/verified/038-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
