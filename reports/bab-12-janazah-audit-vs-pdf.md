# Audit Bab 12: Kitab Janazah terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `012` (Bab 12 pada aplikasi / Bab 11 "Janaiz" pada cetakan PDF): 36 hadis bernomor 531–566. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 317–336, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 20 halaman cetak PDF (317–336) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 36 hadis (531–566). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–7) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-12-janazah-verification.csv).

## Perubahan aplikasi

- **2 perbaikan nomor hadis kosong (`data/verified/012-number-overrides.json`)**:
  - `012.htm:9` (terjemahan HTML berawalan `S36.` karena salah ketik huruf `S` alih-alih angka `5`) → `536`.
  - `012.htm:52` (terjemahan HTML berawalan `566 Samurah...` tanpa tanda titik) → `566`.
- **15 terjemahan HTML** (533, 536, 539, 540, 541, 545, 546, 554, 556, 557, 558, 559, 563, 565, 566) diganti dengan penyalinan visual penuh dari PDF; **21 terjemahan PDF lama** diperiksa ulang secara visual dan dibersihkan. Kini 36/36 hadis kitab `012` berlabel sumber PDF dan berurutan 531–566.
- **Perbaikan bug fatal pertukaran hadis 555/556**:
  - Sebelumnya hadis `555` memuat terjemahan PDF milik hadis `556` (*"...mengumumkan kepada kami kematian raja Najasyi... Mohonlah ampunan buat saudara kalian."*), sedangkan `556` masih memakai ekstraksi HTML lama. Keduanya kini memuat terjemahan dan sitasi visual PDF masing-masing secara tepat (hlm. 332).
- **Pemulihan teks terpotong, kebocoran catatan kaki, dan artefak OCR**:
  - Hadis 531 (hlm. 317): memulihkan pembuka `Usamah bin `, memperbaiki `3abal` → `Jabal`, `pengasih/` → `pengasih.'`, `Sabda Nabi ﷺ:`, dan 4 paragraf.
  - Hadis 542 (hlm. 325–326): membuang kebocoran catatan kaki `1 Al-Mumtahariah: 1 2` serta membersihkan artefak OCR berat (`«s`, `Rdsulullah jg`, `rnembacakan`, `pi/n`, `wanlta`, `Fularidh`, `Tafe/r"`).
  - Hadis 547 (hlm. 328–329): membuang kebocoran catatan kaki `3 Tumbuhan dari Hijaz...`, memulihkan `Nabi ﷺ`, memperbaiki `kepaianya` → `kepalanya` dan `Kemudlan` → `Kemudian`.
  - Hadis 564 (hlm. 335): memulihkan pembuka `Jabir bin ` dan memperbaiki `Nabi sig` → `Nabi ﷺ`.
  - Membersihkan artefak OCR lainnya pada 532, 534 (`dimakrvhkan`), 535 (`Umar as`), 537 (`beiiau`, `Abu 3 ahal`), 544 (`/` dan `Rasulullah ﷺ`), 548 (`r®`, `berwama`), 549 (`istri Nabi ﷺ`), 551 (`q^ath?4`), 552 (`Rasulullah Hg`), 553 (`Khatthab m`), 560 (`s»`, `mengetahuj`, `la`), dan 562 (`sc`, `dan kalian` → `dari kalian`, `iatidaksedang`), serta membuang penanda catatan kaki 2, 4, 5, 6, 7.
- **8 hadis (10 koreksi) Arab HTML sesuai cetak PDF (`data/verified/012-pdf-arabic-corrections.json`)**:
  - 534: `عُمَرَ بْنَ` → `عُمَرَ بْنِ` (hlm. 319)
  - 536: `وزِرَةٌ` → `وَازِرَةٌ` dan `أُبِي مُلَيْكَةَ` → `أَبِي مُلَيْكَةَ` (hlm. 320)
  - 544: `حديث أُمَّ عَطِيَّةَ` → `حديث أُمِّ عَطِيَّةَ` dan `فَلَمَّا اذنَّاهُ` → `فَلَمَّا فَرَغْنَا آذَنَّاهُ` (memulihkan kata `فَرَغْنَا` yang hilang di HTML, hlm. 326)
  - 545: `وِتْرًا َكَانَ فِيهِ` → `وِتْرًا كَانَ فِيهِ` (hlm. 327)
  - 550: `أَبِي هُرَيْرَةً` → `أَبِي هُرَيْرَةَ` (hlm. 330)
  - 551: `حَتَّى يُصَلِّي عَلَيْهَا` → `حَتَّى يُصَلَّى عَلَيْهَا` (hlm. 330)
  - 556: `َلأخِيكُمْ` → `لأَخِيكُمْ` (hlm. 332)
  - 562: `أَوْ تَوضَعَ` → `أَوْ تُوضَعَ` (hlm. 334)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 531 | 317 | Baik sitasi Arab maupun Indonesia mencetak `Kitab: "Jenazah" (32)` (seharusnya 23). |
| 535 | 319–320 | Sitasi Arab mencetak nomor bab `٣٢` (32), sedangkan sitasi Indonesia mencetak `(33)`. |
| 538 | 323 | Terjemahan PDF menulis `ditangisi suaminya` padahal teks Arabnya `يَبْكِي عَلَيْهَا أَهْلُهَا` (keluarganya), dan menulis `dikuburnya` tanpa spasi. |
| 540 | 324 | Pada paragraf 3, cetakan PDF mengosongkan ruang simbol `ﷺ` setelah kata `Rasulullah` (`perintah Rasulullah  dan tidak membiarkan Nabi`). |
| 545 | 327–328 | Baik sitasi Arab maupun Indonesia tidak mencantumkan nomor bab di akhir judul bab. |
| 546 | 328 | Baik sitasi Arab maupun Indonesia mencetak `Kitab: "Jenazah" (33)` (seharusnya 23). |
| 547 | 328 | Baik Arab (`خَبَّاتٍ`) maupun Indonesia (`Khabat`) pada cetakan PDF dan HTML menulis ta' alih-alih ba' (sebenarnya Khabbab / خَبَّابٍ). |
| 563 | 335 | Sitasi Arab mencetak nomor bab `٤٩` (49), sedangkan sitasi Indonesia mencetak `(50)`. |

## Bukti & pemeriksaan ulang

- Nomor hadis terverifikasi disimpan di `data/verified/012-number-overrides.json`, terjemahan di `data/verified/012-pdf-translations.json`, koreksi Arab di `data/verified/012-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/012-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
