# Audit Bab 43: Kitab Mimpi (Arru'ya) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `043` (Bab 43 "Kitab Mimpi (Arru'ya)"; tercetak sebagai "BAB 44 MIMPI" pada PDF): **12 hadis** bernomor **1456–1467**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **909–922** (14 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 14 halaman cetak PDF (909–922) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 12 hadis (1456–1467). Seluruh terjemahan, sitasi, honorifik (`ﷺ`, `a.s.`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-43-mimpi-verification.csv).

## Perubahan aplikasi

- **12 terjemahan PDF terverifikasi visual penuh** (`data/verified/043-pdf-translations.json`).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `043` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1458, 1460 | 910–911 | Sitasi bab PDF mencetak `sebagian dari empat puluh dari kenabian` (kurang kata `enam`). |
| 1462 | 912 | Terjemahan PDF mencetak `Nabi menjawab` tanpa simbol `ﷺ` di dua tempat. |
| 1463 | 913 | Cetakan PDF memuat kurung tutup ganda `(sejenis kayu))`. |
| 1465 | 914–915 | Terjemahan PDF mencetak `Rasulullah berkata` tanpa simbol `ﷺ` dan sitasi singkat `(HR Bukhari dan Muslim)` tanpa rincian kitab/bab. |
| 1467 | 917–919 | Sitasi Arab mencetak bab `٤٨` sedangkan Indonesia mencetak `(10)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/043-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/043-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
