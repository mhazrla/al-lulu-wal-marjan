# Audit Bab 41: Kitab Tuntunan Menggunakan Kata-Kata Yang Sopan dan Adab terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `041` (Bab 41 "Kitab Tuntunan Menggunakan Kata-Kata Yang Sopan Dan Adab"; tercetak sebagai "BAB 42 PERKATAAN SOPAN" pada PDF): **5 hadis** bernomor **1449–1453**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **903–905** (3 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 3 halaman cetak PDF (903–905) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 5 hadis (1449–1453). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, diakritik (`î`), dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-41-kata-kata-sopan-verification.csv).

## Perubahan aplikasi

- **5 terjemahan PDF terverifikasi visual penuh** (`data/verified/041-pdf-translations.json`).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `041` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1449 | 903 | Terjemahan PDF mencetak `(pencipta)masa` tanpa spasi. |
| 1451–1453 | 904–905 | Cetakan PDF memuat kurung tutup ganda pada keterangan arti (`(pemeliharaku))`, `(diriku ada kekurangan))`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/041-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/041-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
