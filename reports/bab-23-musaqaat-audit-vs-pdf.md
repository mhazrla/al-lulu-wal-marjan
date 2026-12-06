# Audit Bab 23: Kitab Al-Musaqaat terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `023` (Bab 23 "Kitab Al-Musaqaat"): **42 hadis** bernomor **999–1040**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **603–624** (22 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 22 halaman cetak PDF (603–624) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 42 hadis (999–1040). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-23-musaqaat-verification.csv).

## Perubahan aplikasi

- **42 terjemahan PDF terverifikasi visual penuh** (`data/verified/023-pdf-translations.json`).
- Perbaikan tukar sel HTML `023.htm` baris 11–14 pada `tools/build.mjs` (judul seksi baris 11/13 dan terjemahan hadis `1005`/`1006` baris 12/14 yang saling tertukar).
- 2 perbaikan nomor (`data/verified/023-number-overrides.json`): `023.htm:10` → `1004` (`1 00 4.`) dan `023.htm:17` → `1008` (`11 08.`).
- **8 hadis (8 koreksi) Arab HTML sesuai cetak PDF (`data/verified/023-pdf-arabic-corrections.json`)**:
  - **999**: `ثَمَانُونَ وَ سْقَ تَمْرٍ، وَعِشْرُونَ وَ سْقَ` → `ثَمَانُونَ وَسْقَ تَمْرٍ، وَعِشْرُونَ وَسْقَ`.
  - **1025**: `بِبَيْعِ آخَرَ` → `بِبَيْعٍ آخَرَ`.
  - **1027**: `فَإَنَّ ابْنَ عَبَّاسٍ` → `فَإِنَّ ابْنَ عَبَّاسٍ`.
  - **1028**: `وَبَيْنَهُمًا` → `وَبَيْنَهُمَا`.
  - **1029**: `فَدَعَالَهُ` → `فَدَعَا لَهُ`.
  - **1030**: `عَلَى نَاضِحِ لَنَا` → `عَلَى نَاضِحٍ لَنَا`.
  - **1038**: `فِي حَقِّ،` → `فِي حَقٍّ،`.
  - **1039**: `اجْتَنِبَ الأَرْضَ` → `اجْتَنِبِ الأَرْضَ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1006 | 607 | Sitasi Arab mencetak bab `١٧` sedangkan Indonesia mencetak `(18)`. |
| 1013 | 610 | Sitasi Indonesia PDF mencetak `"Bercocok-tanan"`. |
| 1014 | 610–611 | Sitasi Indonesia PDF mencetak `"Bercocok-tanan"`. |
| 1029 | 618–619 | Sitasi Arab mencetak kitab `٥٤ كتاب الشروط` sedangkan Indonesia mencetak `Kitab: "Persyaratan" (45)`. |
| 1034 | 621 | Teks Arab HTML maupun PDF mencetak `حديث ابْنُ عَبَّاسٍ` dengan dhammah pada `ابْنُ`. |
| 1040 | 624 | Teks Arab HTML maupun PDF mencetak `قَضَى النَّبِيُّ` tanpa `صلى الله عليه وسلم`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/023-pdf-translations.json`, koreksi Arab di `data/verified/023-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/023-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
