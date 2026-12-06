# Audit Bab 13: Kitab Zakat terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `013` (Bab 13 pada aplikasi / Bab 12 "Zakat" pada cetakan PDF): 85 hadis bernomor 567–651. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 337–396, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 60 halaman cetak PDF (337–396) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 85 hadis (567–651). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–14) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-13-zakat-verification.csv).

## Perubahan aplikasi

- **8 perbaikan nomor hadis (`data/verified/013-number-overrides.json`)**:
  - 6 nomor kosong akibat hilang titik atau memakai koma/tanda hubung di HTML: `013.htm:51` (`599 `) → `599`, `013.htm:53` (`600,`) → `600`, `013.htm:84` (`619 `) → `619`, `013.htm:90` (`623-`) → `623`, `013.htm:104` (`631 `) → `631`, dan `013.htm:117` (`642-`) → `642`.
  - **Perbaikan bug fatal pertukaran hadis 604/605 (`013.htm:59` & `013.htm:60`)**: pada HTML sumber, baris `013.htm:59` memuat teks Arab hadis 604 (`لاَ تَصُومُ الْمَرْأَةُ...`) tetapi diberi nomor & terjemahan `605-`, sedangkan `013.htm:60` memuat teks Arab hadis 605 (`إِذَا أَنْفَقَتِ الْمَرْأَةُ...`) tetapi diberi nomor `604.` sehingga importer lama menempelkan terjemahan PDF 604 pada teks Arab 605. Kini `013.htm:59` → `604` dan `013.htm:60` → `605` dengan terjemahan dan sitasi visual PDF masing-masing (hlm. 362).
- **40 terjemahan HTML** diganti dengan penyalinan visual penuh dari PDF; **45 terjemahan PDF lama** diperiksa ulang secara visual dan dibersihkan. Kini 85/85 hadis kitab `013` berlabel sumber PDF dan berurutan 567–651.
- **Pemulihan teks terpotong, kebocoran catatan kaki, dan artefak OCR**:
  - Memulihkan 2 paragraf awal hadis 614 yang terpotong OCR, memulihkan sitasi hadis 625 yang terpotong pada `[ 81)`, serta menyalin penuh 7 hadis yang sebelumnya terlewat ekstraksi penanda OCR (590, 593, 594, 597, 603, 605, 626).
  - Membuang kebocoran catatan kaki 11 pada hadis 632 (`11 Hawazin adalah nama kabilah...`) serta seluruh penanda angka catatan kaki 1–14 (hadis 574, 577, 578, 579, 582, 587, 590, 592, 598, 622, 632, 637, 638).
  - Membersihkan artefak OCR berat di seluruh bab (mis. `3agalah din`, `Dagalah`, `nerakal`, `Taisir`, `Panganlah`, `Kemarilahl`, `Rasuiullah`, `iitnah`, `Dangan`, `berhaia`, `Aliasberkata`, `Zataf`, `tempqt`, nomor halaman bocor `360`/`363`/`375`/`378`/`380`/`385`/`389`/`391`, serta pemulihan seluruh `ﷺ`).
  - Memperbaiki erratum non-kata cetak PDF yang jelas: `besabda` → `bersabda` (621, hlm. 373) dan `Pekertii` → `Pekerti` (634, hlm. 383).
- **21 hadis (26 koreksi) Arab HTML sesuai cetak PDF (`data/verified/013-pdf-arabic-corrections.json`)**:
  - 571: `مُدَيْنِ` → `مُدَّيْنِ` (hlm. 339)
  - 579: `لاَ أُرَى` → `لاَ أَرَى` dan `أُرَى أَنَّ` → `أَرَى أَنَّ` (hlm. 346)
  - 581: `أَعْتَقَ غُلاَمًا عنْ دُبُرٍ` → `أَعْتَقَ غُلاَمًا لَهُ عَنْ دُبُرٍ` — memulihkan kata `لَهُ` yang hilang di HTML (hlm. 348)
  - 584: `أَيَجْزِي` → `أَيُجْزِي` (2x, hlm. 350)
  - 586: `أَبِي مِسْعُودٍ` → `أَبِي مَسْعُودٍ` (hlm. 351)
  - 588: `تَصَدَقَتْ` → `تَصَدَّقَتْ` (hlm. 352)
  - 591: `مَلَكَانَ` → `مَلَكَانِ` (hlm. 353)
  - 596: `بَشِقِّ` → `بِشِقِّ` (hlm. 356)
  - 600: `كَلَّمَا` → `كُلَّمَا` (hlm. 359)
  - 606: `عَلَي` → `عَلَى` (hlm. 363)
  - 611: `تُمْهِلُ ... بَلَغْتِ` → `تُمْهِلْ ... بَلَغَتِ` (hlm. 366)
  - 614: `أَرْزأْ` → `أَرْزَأُ` (hlm. 368)
  - 616: `الْمِسْكِينُ لاَ يَجِدُ` → `الْمِسْكِينُ الَّذِي لاَ يَجِدُ` — memulihkan kata `الَّذِي` yang hilang di HTML (hlm. 370)
  - 623: menyelaraskan matan Arab HTML (`مِلْءَ وَادٍ مَالاً... عَيْنَ ابْنِ آدَمَ`) dengan cetak PDF (`وَادِيَانِ مِنْ مَالٍ لاَبْتَغَى ثَالِثًا... جَوْفَ ابْنِ آدَمَ`) yang sepadan dengan terjemahan (hlm. 374)
  - 631: `لأُرَاهُ` → `لأَرَاهُ` (3x, hlm. 380)
  - 634: `تَرَدُّ` → `تُرَدُّ` (hlm. 383)
  - 638: `فَقَالَ لَهُ: شَقِيتُ` → `فَقَالَ لَهُ: لَقَدْ شَقِيتُ` — memulihkan kata `لَقَدْ` yang hilang di HTML (hlm. 386)
  - 639: `نَاتِىءُ` → `نَاتِئُ`, `إَنَّ ... عَقِبَ` → `إِنَّ ... عَقِبِ` (hlm. 387)
  - 641: `وَيَيْظُرُ فِي الرِّيشِ` → `وَيَنْظُرُ فِي الرِّيشِ` (salah huruf `ي` → `ن`, hlm. 390)
  - 643: `خَدْعَةٌ` → `خُدْعَةٌ` (hlm. 392)
  - 650: `بِيَدِهِ/` → `بِيَدِهِ` (membuang karakter `/` liar di HTML, hlm. 395)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 574 | 341 | Terjemahan PDF mencetak `pahala pagi pemiliknya` (maksudnya `bagi`). |
| 580 | 347 | Sitasi Arab mencetak `١١ سورة هود: ٢ باب`, sedangkan sitasi Indonesia mencetak `Surat: Huud, Bab: ... (11)`. |
| 582 | 348–349 | Baik sitasi Arab maupun Indonesia tidak mencantumkan judul/nomor `Bab:`, hanya `Kitab: "Zakat untuk kerabat" (44)`. |
| 587 | 351–352 | Baik sitasi Arab (`٥١ كتاب الأذان`) maupun Indonesia mencetak `Kitab: "Azan" (51)` (sebenarnya 51 adalah Kitab Hibah/Hadiah). |
| 606 | 363 | Sitasi Arab mencetak nomor bab `٤` (4), sedangkan sitasi Indonesia mencetak `(122)`. |
| 610 | 365–366 | Baik sitasi Arab (`١٠ كتاب الزكاة`) maupun Indonesia mencetak `Kitab: "Zakat" (10)` (seharusnya 10 adalah Azan). |
| 617 | 371 | Baik sitasi Arab (`٣٤ كتاب الزكاة`) maupun Indonesia mencetak `Kitab: "Zakat" (34)` (seharusnya 24). |
| 628 | 378–379 | Sitasi Arab mencetak nomor bab `١٧` (17), sedangkan sitasi Indonesia mencetak `(15)`. |
| 633 | 383 | Sitasi Arab mencetak nomor bab `١٤` (14), sedangkan sitasi Indonesia mencetak `(19)`. |
| 639 | 387–388 | Baik sitasi Arab (`٦ كتاب الأنبياء`) maupun Indonesia mencetak `Kitab: "Para Nabi" (6)` (seharusnya 60). |
| 642 | 391 | Sitasi Arab mencetak nomor bab `٢٥` (25), sedangkan sitasi Indonesia mencetak `(5)`. |
| 651 | 395 | Terjemahan PDF mencetak `mendoakanya` (satu huruf `n`). |

## Bukti & pemeriksaan ulang

- Nomor hadis terverifikasi disimpan di `data/verified/013-number-overrides.json`, terjemahan di `data/verified/013-pdf-translations.json`, koreksi Arab di `data/verified/013-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/013-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
