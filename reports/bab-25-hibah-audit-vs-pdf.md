# Audit Bab 25: Kitab Al-Hibah (Pemberian) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `025` (Bab 25 "Kitab Al-Hibah (Pemberian)"): **7 hadis** bernomor **1045–1051**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **629–632** (4 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 4 halaman cetak PDF (629–632) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 7 hadis (1045–1051). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-25-hibah-verification.csv).

## Perubahan aplikasi

- **7 terjemahan PDF terverifikasi visual penuh** (`data/verified/025-pdf-translations.json`).
- **1 hadis (1 koreksi) Arab HTML sesuai cetak PDF (`data/verified/025-pdf-arabic-corrections.json`)**:
  - **1049**: `قَالَ:سَمِعْتُ` → `قَالَ: سَمِعْتُ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1046 | 629–630 | Teks Arab PDF mencetak `عَبْدِ اللهِ بْنِ عُمَرَ، أَنَّ عُمَرَ بْنَ الْخَطَّابِ` sedangkan terjemahan PDF langsung memulai dengan `Umar bin Khatthab meriwayatkan`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/025-pdf-translations.json`, koreksi Arab di `data/verified/025-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/025-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
