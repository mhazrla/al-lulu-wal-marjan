# Audit Bab 17: Kitab Nikah (Perkawinan) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `017` (Bab 17 pada aplikasi / Bab 16 "Nikah" pada cetakan PDF): **32 hadis** bernomor **884–915**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **519–538** (20 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 20 halaman cetak PDF (519–538; hlm. 538 kosong pembatas bab) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 32 hadis (884–915). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-17-nikah-verification.csv).

## Perubahan aplikasi

- **Perbaikan bug struktural judul bab tertukar pada `017.htm` (`tools/build.mjs`)**:
  - Baris `017.htm:10` (`تحريم نكاح المحرم وكراهة خطبته`) dan `017.htm:12` (`تحريم الخطبة على خطبة أخيه حتى يأذن أو يترك`) tertukar sel Indonesianya pada HTML sumber (`BAB: HARAM MEMINANG...` vs `BAB: ORANG YANG IHRAM HARAM NIKAH`). `parseRows` menukar kembali kedua sel Indonesia tersebut ke pasangan Arabnya tanpa mengubah HTML sumber.
- **3 perbaikan nomor hadis (`data/verified/017-number-overrides.json`)**:
  - `017.htm:1` (`8 84. Alqamah...` spasi di tengah angka) → `884`
  - `017.htm:2` (`885 Anas...` tanpa titik) → `885`
  - `017.htm:35` (`906 Abdullah...` tanpa titik) → `906`
- **32 terjemahan PDF terverifikasi visual penuh** (`data/verified/017-pdf-translations.json`): 12 menggantikan teks HTML dan 20 membersihkan impor PDF lama.
- **Perbaikan erratum non-kata cetak PDF yang jelas**:
  - `Budi Pekertii` → `Budi Pekerti` (897, hlm. 526), `menundukkkan` → `menundukkan` (898, hlm. 526), `Asf-Shâffât` → `Ash-Shâffât` (900, hlm. 528).
- **3 hadis (4 koreksi) Arab HTML sesuai cetak PDF (`data/verified/017-pdf-arabic-corrections.json`)**:
  - **900** (hlm. 528): **Memulihkan paruh awal Arab hadis 900** (`حديث أَنَسٍ أَنَّ رَسُولَ اللهِ صلى الله عليه وسلم، غَزَا خَيْبَرَ ... وَتَزَوَّجَهَا.`) yang sebelumnya hilang dari `017.htm:27` karena nyasar ke `016.htm:172`, sekaligus memperbaiki `زُقَاقٍ خَيْبَرَ` → `زُقَاقِ خَيْبَرَ` sesuai PDF hlm. 528.
  - **901** (hlm. 529): `ثَمَّ أَعْتَقَهَا` → `ثُمَّ أَعْتَقَهَا`.
  - **908** (hlm. 533): `وَأَبُو بَكْرِ جَالِسٌ` → `وَأَبُو بَكْرٍ جَالِسٌ`, `يَا أَبَا بَكَرٍ` → `يَا أَبَا بَكْرٍ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 888 | 521 | Matan Arab cetak PDF mencetak `فَأَتَانَا رَسُولُ اللهِ`, sedangkan HTML/Shahih Bukhari mencetak `فَأَتَانَا رَسُولُ رَسُولِ اللهِ` (matan HTML dipertahankan). |
| 898 | 526–527 | Sitasi Arab mencetak `٦٦ كتاب فضائل القرآن` (66), sedangkan sitasi Indonesia mencetak `Kitab: "Nikah" (67)`. |
| 899 | 527 | Sitasi Arab mencetak bab `٥٦` (56), sedangkan sitasi Indonesia mencetak `(57)`. |
| 900 | 528 | Kutipan ayat `maka (amat buruklah...` tidak ditutup kurung sebelum `(Ash-Shâffât: 177)`. |
| 905 | 532 | Sitasi Arab mencetak bab `٦٤` (64), sedangkan sitasi Indonesia mencetak `(68)`. |
| 907, 912 | 533, 536 | Tanda kutip tunggal penutup tidak dicetak sebelum kutip ganda akhir sesuai cetakan PDF. |
| 908 | 534 | Sitasi Arab mencetak `٥٢ كتاب الشهادات` (52), sedangkan sitasi Indonesia mencetak `Kitab: "Persaksian" (67)`. |
| 911 | 535 | Kedua sitasi Arab dan Indonesia mencetak nomor kitab Tafsir `25` (pada Shahih Bukhari seharusnya `65`). |

## Bukti & pemeriksaan ulang

- Nomor hadis disimpan di `data/verified/017-number-overrides.json`, terjemahan di `data/verified/017-pdf-translations.json`, koreksi Arab di `data/verified/017-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/017-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
