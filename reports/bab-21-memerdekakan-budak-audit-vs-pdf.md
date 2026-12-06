# Audit Bab 21: Kitab Memerdekakan Budak terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `021` (Bab 21 "Memerdekakan Budak"): **7 hadis** bernomor **958–964**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **579–584** (6 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 6 halaman cetak PDF (579–584) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 7 hadis (958–964). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-21-memerdekakan-budak-verification.csv).

## Perubahan aplikasi

- **7 terjemahan PDF terverifikasi visual penuh** (`data/verified/021-pdf-translations.json`): 5 menggantikan teks HTML dan 2 membersihkan impor PDF lama.
- **2 hadis (3 koreksi) Arab HTML sesuai cetak PDF (`data/verified/021-pdf-arabic-corrections.json`)**:
  - **960** (hlm. 580): `َلأهْلِهَا` → `لِأَهْلِهَا`, `فِي كَتَابِ اللهِ` → `فِي كِتَابِ اللهِ`.
  - **964** (hlm. 583): `اسْتَنْقَذَاللهُ` → `اسْتَنْقَذَ اللهُ` (memulihkan spasi yang hilang).

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 959 | 579–580 | Sitasi Arab mencetak `٤٧ كتاب الشركة` (47), sedangkan sitasi Indonesia mencetak `Kitab: "Kerjasama" (67)`. |
| 960 | 580–581 | Sitasi Arab mencetak `٥٠ كتاب المكاتب` (50), sedangkan sitasi Indonesia mencetak `Kitab: "Pembebasan budak" (51)`. |
| 961 | 581 | Terjemahan PDF mencetak `Aisyah, istri Nabi, meriwayatkan,` tanpa `ﷺ` setelah `Nabi`. |
| 963 | 582–583 | Cetakan Arab PDF hlm. 582 melewatkan kata `خَطَبَ` di awal matan meski terjemahan hlm. 583 mencetak `Ali berkhutbah` (kata `خَطَبَ` pada HTML dipertahankan). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/021-pdf-translations.json`, koreksi Arab di `data/verified/021-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/021-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
