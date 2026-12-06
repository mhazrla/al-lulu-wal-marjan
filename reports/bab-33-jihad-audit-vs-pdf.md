# Audit Bab 33: Kitab Jihad (Berjuang Untuk Menegakkan Agama Allah) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `033` (Bab 33 "Kitab Jihad"): **64 hadis** bernomor **1129–1192**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **693–750** (58 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 58 halaman cetak PDF (693–750) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 64 hadis (1129–1192). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-33-jihad-verification.csv).

## Perubahan aplikasi

- **64 terjemahan PDF terverifikasi visual penuh** (`data/verified/033-pdf-translations.json`).
- **5 pemulihan nomor hadis kosong HTML** (`data/verified/033-number-overrides.json`): `033.htm:22` → `1141`, `033.htm:28` → `1145`, `033.htm:36` → `1151`, `033.htm:83` → `1180`, `033.htm:93` → `1187`.
- **7 hadis (8 koreksi) Arab HTML sesuai cetak PDF (`data/verified/033-pdf-arabic-corrections.json`)**:
  - **1137**: `لاَتَمَنَّوْا` → `لاَ تَمَنَّوْا`.
  - **1149**: `عَلَيْهِا` → `عَلَيْهَا`; `وَعَذَْرهُ` → `وَعُذْرَهُ`.
  - **1150**: `وَصَدَقَتِهِ ُ بَالْمَدِينَةِ` → `وَصَدَقَتِهِ بِالْمَدِينَةِ`.
  - **1164**: `مِنَ قَيْسٍ` → `مِنْ قَيْسٍ`.
  - **1165**: `عُمْرِو` → `عَمْرٍو`.
  - **1181**: `لاَقَيْنَاوَأَلْقِيَنْ` → `لاَقَيْنَا وَأَلْقِيَنْ`.
  - **1182**: `لاَقَيْنَاإِنَّ` → `لاَقَيْنَا إِنَّ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1130 | 694 | Sitasi Arab mencetak kitab `٦٤` (*Al-Maghazi*) sedangkan Indonesia mencetak `(49)`. |
| 1131 | 694 | Terjemahan PDF mencetak `Nabi bersabda` tanpa simbol `ﷺ`. |
| 1133 | 695 | Terjemahan PDF mencetak `Nabi bersabda` tanpa simbol `ﷺ`. |
| 1135 | 695 | Sitasi Arab pada PDF tidak mencantumkan nomor kitab, sedangkan Indonesia mencantumkan `(56)`. |
| 1140 | 698 | Sitasi Arab mencetak kitab `٦٤` (*Al-Maghazi*) sedangkan Indonesia mencetak `"Jihad" (56)`. |
| 1144 | 700–702 | Sitasi Arab mencetak kitab `٧` (seharusnya `٥٧`), dan terjemahan mencetak `(maksudnya Abu Tolhah)` padahal perawi/tokohnya adalah Abu Qatadah. |
| 1146 | 704 | Sitasi Arab dan Indonesia sama-sama mencetak kitab `34` (seharusnya `56`). |
| 1165 | 727 | Terjemahan PDF mencetak `Rasulullah berkata` dan `Nabi` tanpa simbol `ﷺ` di beberapa tempat. |
| 1170 | 730 | Terjemahan PDF mencetak salah ketik `tetang` (seharusnya `tentang`). |
| 1185 | 745 | Terjemahan PDF mencetak `tidak akan hidup selama-lamanya` (menyimpang dari matan Arab `مَا حَيِينَا أَبَدًا` / selama kami masih hidup). |
| 1188 | 748 | Hadis tentang *Istisqa* ditempatkan di bawah subbab Jumlah Peperangan Nabi pada HTML maupun cetak PDF. |
| 1189 | 748 | Teks Arab pada PDF terpotong setelah `قَالَ:`, sedangkan sumber HTML mempertahankan teks Arab lengkap (`سَبْعَ عَشْرَةَ... الْعُشَيْرُ`). |
| 1190 | 749 | Sitasi Arab mencetak bab `٨٩` sedangkan Indonesia mencetak `(37)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/033-pdf-translations.json`, pemulihan nomor di `data/verified/033-number-overrides.json`, koreksi Arab di `data/verified/033-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/033-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
