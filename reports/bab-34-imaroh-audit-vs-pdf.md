# Audit Bab 34: Kitab Imaroh (Pimpinan/Pemerintahan) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `034` (Bab 34 "Kitab Imaroh (Pimpinan/Pemerintahan)"; tercetak sebagai "BAB 35 IMARAH (KEPEMIMPINAN)" pada PDF): **61 hadis** bernomor **1193–1253**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **751–785** (35 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 35 halaman cetak PDF (751–785) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 61 hadis (1193–1253). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-34-imaroh-verification.csv).

## Perubahan aplikasi

- **61 terjemahan PDF terverifikasi visual penuh** (`data/verified/034-pdf-translations.json`).
- **5 pemulihan nomor hadis kosong/duplikat HTML** (`data/verified/034-number-overrides.json`): `034.htm:2` → `1193`, `034.htm:32` → `1213`, `034.htm:82` (`124S.`) → `1245`, `034.htm:89` (duplikat `1214`) → `1249`, `034.htm:90` (duplikat `1215`) → `1250`.
- **Perbaikan pertukaran sel Indonesia di `tools/build.mjs`** (`034.htm` baris 91/93 judul subbab dan baris 92/94 hadis `1251`/`1252` yang tertukar antara kolom Arab dan Indonesia).
- **3 hadis (3 koreksi) Arab HTML sesuai cetak PDF (`data/verified/034-pdf-arabic-corrections.json`)**:
  - **1220**: `لَنْ ِيَترَكَ` → `لَنْ يَتِرَكَ`.
  - **1221**: `بَالْكَلاَمِ` → `بِالْكَلاَمِ`.
  - **1245**: `لاِمْرِى` → `لاِمْرِئٍ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1198 | 755 | Terjemahan PDF mencetak `Kemudian Nabi berkata` dan `Kemudian Nabi bersabda` tanpa simbol `ﷺ`. |
| 1199 | 756 | Terjemahan PDF mencetak salah ketik `pemimipin` (seharusnya `pemimpin`). |
| 1200 | 756 | Terjemahan PDF mencetak `Abdullah bin Ziyad` padahal matan Arab mencetak `عُبَيْدُ اللهِ بْنُ زِيَادٍ` (Ubaidillah bin Ziyad). |
| 1202 | 758 | Terjemahan PDF mencetak `mendatangi Nabi` dan `Lantas Nabi bersabda` tanpa simbol `ﷺ`. |
| 1207, 1212 | 762, 766 | Sitasi bab pada PDF tidak menutup tanda petik ganda setelah `mengingkarinya`. |
| 1221 | 770 | Terjemahan PDF mencetak pengulangan kata `telah telah teruji` dan `Demi Allah Rasulullah tidak membaiat` tanpa simbol `ﷺ`. |
| 1224 | 771 | Sitasi Arab mencetak kitab `٥٦` (*Al-Jihad*) sedangkan Indonesia mencetak `(64)`. |
| 1225 | 772 | Terjemahan PDF mencetak `Al-Hafya' hingga Masjid Bani Zuraiq`, sedangkan matan Arab mencetak `مِنَ الثَّنِيَّةِ إِلَى مَسْجِدِ بَنِي زُرَيْقٍ`. |
| 1228 | 773 | Terjemahan PDF mencetak `Rasulullah bersabda` tanpa simbol `ﷺ`. |
| 1230 | 774 | Sitasi bab pada PDF tidak menutup tanda petik ganda setelah `bagi kalian`. |
| 1231 | 774 | Sitasi Arab mencetak bab `٦٧` sedangkan Indonesia mencetak `(27)`. |
| 1232 | 775 | Terjemahan PDF mencetak `padahal ia di dunia tidak memiliki segala sesuatu` (menyimpang dari matan Arab `وَلَهُ مَا عَلَى الأَرْضِ مِنْ شَيْءٍ`). |
| 1237 | 776 | Terjemahan PDF mencetak `Rasulullah ditanya` tanpa simbol `ﷺ`. |
| 1242 | 779 | Terjemahan PDF mencetak salah ketik `kebahagian` (seharusnya `kebahagiaan`). |
| 1244 | 780 | Sitasi Arab mencetak bab `٥` sedangkan Indonesia mencetak `(45)`. |
| 1245 | 781 | Terjemahan PDF mencetak `apa yang niatkan` (tanpa kata `ia`). |
| 1246 | 782 | Terjemahan PDF mencetak `Lalu Rasulullah pun tertidur` tanpa simbol `ﷺ`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/034-pdf-translations.json`, pemulihan nomor di `data/verified/034-number-overrides.json`, koreksi Arab di `data/verified/034-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/034-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
