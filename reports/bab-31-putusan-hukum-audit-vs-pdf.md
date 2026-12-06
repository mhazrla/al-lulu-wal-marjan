# Audit Bab 31: Kitab Putusan Hukum terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `031` (Bab 31 "Kitab Putusan Hukum"): **10 hadis** bernomor **1113–1122**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **678–685** (8 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 8 halaman cetak PDF (678–685) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 10 hadis (1113–1122). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-31-putusan-hukum-verification.csv).

## Perubahan aplikasi

- **10 terjemahan PDF terverifikasi visual penuh** (`data/verified/031-pdf-translations.json`).
- **2 hadis (2 koreksi) Arab HTML sesuai cetak PDF (`data/verified/031-pdf-arabic-corrections.json`)**:
  - **1113**: `رَسُولَ اللهِ` → `رَسُولُ اللهِ`.
  - **1116**: `لاَ أُرَاهُ` → `لاَ أَرَاهُ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1115 | 681 | Sitasi Arab mencetak bab `٩` sedangkan Indonesia mencetak `(17)`. |
| 1122 | 685 | Sitasi Indonesia PDF mencetak `Telah mencetitakan` (salah ketik dari `menceritakan`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/031-pdf-translations.json`, koreksi Arab di `data/verified/031-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/031-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
