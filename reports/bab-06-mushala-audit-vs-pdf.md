# Audit Ulang Bab 6: Kitab Mushala (Masjid dan Tempat-Tempat Shalat) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `006` (Bab 6 pada aplikasi / Bab 5 "Masjid dan Tempat-Tempat Shalat" pada cetakan PDF): 100 hadis bernomor 298–397. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 201–247 (halaman 248 kosong), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 47 halaman cetak PDF (201–247) dirender menjadi gambar PNG dan diperiksa ulang secara visual penuh untuk seluruh 100 hadis (298–397), menggantikan berkas parsial lama (`data/mushala-pdf-arabic-corrections.json` dan `data/pdf-translations.json` untuk kitab `006`) dengan paket terverifikasi `data/verified/006-*`. Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–19) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-06-mushala-verification.csv).

## Perubahan aplikasi

- **Pengukuhan 6 perbaikan nomor hadis** melalui `data/verified/006-number-overrides.json`: `006.htm:48` → `330`, `006.htm:82` (`553`) → `353`, `006.htm:84` → `354`, `006.htm:108` → `371`, `006.htm:110` → `372`, `006.htm:134` → `389`. Urutan nomor hadis kitab `006` utuh dan berurutan 298–397 tanpa nomor kosong atau duplikat.
- **Perbaikan nomor bab sitasi yang keliru pada salinan lama**:
  - Hadis 306 (hlm. 205): sitasi bab `(6)` → `(62)`.
  - Hadis 310 (hlm. 207): sitasi bab `(110)` → `(118)`.
- **Pemulihan honorifik `ﷺ`, frasa hilang, pembersihan artefak OCR, dan pemisahan paragraf**:
  - Memulihkan `ﷺ` yang hilang pada hadis 299 (sitasi), 300 (matan & sitasi), 302 (2 lokasi), 309, 349, dan 396 (2 lokasi).
  - Memulihkan kata/frasa yang terlewat pada salinan lama: `ia` (334), `mereka (penghuni kubur)` (343), `beliau` (375), `dan` sebelum `ke arah jenggot` (376), `(rumahmu)` & `(sihirnya)` (396), serta tanda kurung cetak pada 310, 316, 335, 337, 342, 355, 380, dan 383.
  - Membersihkan artefak OCR `/'Maka` pada sitasi hadis 350 serta spasi berlebih/hilang pada sitasi 302, 308, 336, 339, 360, 363, 386, 388, dan 393.
  - Memulihkan pemisahan paragraf (`\n\n`) sesuai tata letak cetak PDF pada 25+ hadis multiparagraf (298, 300–302, 305–306, 308, 313–316, 332–333, 336–337, 345, 348–349, 351, 355, 366, 375–376, 379–380, 384, 387, 389, 392, 394, 396).
- **69 hadis terkoreksi Arab terhadap HTML sumber (`data/verified/006-pdf-arabic-corrections.json`)**:
  - Memperbaiki 2 cacat posisi honorifik dari berkas lama: hadis 372 (sebelumnya keliru meletakkan `رضي الله عنها` setelah `بِالْعِشَاءِ`, kini tepat setelah `عَائِشَةَ`) dan hadis 385 (sebelumnya keliru meletakkan `رضي الله عنه` setelah `صلى الله عليه وسلم`, kini tepat setelah `مَحْمُودِ بْنِ الرَّبِيعِ`).
  - Memulihkan honorifik sahabat yang tercetak di PDF (termasuk hadis 383 dan 394 yang terlewat pada audit lama, serta menyesuaikan hadis 342 menjadi bentuk tunggal `رضي الله عنه` sesuai cetak PDF hlm. 219).
  - **16 koreksi lafal/harakat/ejaan Arab nyata sesuai cetak PDF**:
    - 298: `بَيْنَهُمًا` → `بَيْنَهُمَا` (hlm. 201)
    - 301: `الآخِرَهْفَاغْفِرْ` → `الآخِرَهْ فَاغْفِرْ` (hlm. 202, memulihkan spasi hilang)
    - 302: `أَنَّ يُوَجَّهَ` → `أَنْ يُوَجَّهَ` (hlm. 203)
    - 306: `مِسْجِدًا` → `مَسْجِدًا` (hlm. 205)
    - 310: `صَلَيْتُ` → `صَلَّيْتُ` (hlm. 206)
    - 316: `وَلِتُعلَّمُوا` → `وَلِتَعَلَّمُوا` (hlm. 209)
    - 317: `نُهِيَ أَنْ يُصَلِّيَ` → `نَهَى النَّبِيُّ صلى الله عليه وسلم أَنْ يُصَلِّيَ` (hlm. 210, memulihkan subjek yang hilang di HTML)
    - 319: `فِي جِدَارَ الْقِبْلَةِ` → `فِي جِدَارِ الْقِبْلَةِ` (hlm. 211)
    - 334: `قُضِيَ ْالأَذَانُ` → `قُضِيَ الأَذَانُ` (hlm. 215, menghapus sukun nyasar)
    - 342: `بَالتَّكْبِيرِ` → `بِالتَّكْبِيرِ` (hlm. 219)
    - 345: `زَوْجِ النَّبِيَّ` → `زَوْجِ النَّبِيِّ`, `إِنِّي أَعُوذَ بِكَ` → `إِنِّي أَعُوذُ بِكَ`, `فَكَذِبَ` → `فَكَذَبَ` (hlm. 220)
    - 348: `جَاءَ الْفُقَرَاءِ` → `جَاءَ الْفُقَرَاءُ` (hlm. 221)
    - 368: `حديث جَرِيرٍ` → `حديث جَرِيرِ بْنِ عَبْدِ اللهِ رضي الله عنه` (hlm. 230)
    - 377: `الْمُوْمنَاتِ` → `الْمُؤْمِنَاتِ` (hlm. 235)
    - 382: `آمُرَ ُرَجُلاً` → `آمُرَ رَجُلاً` (hlm. 237, menghapus dammah nyasar)
    - 386: `عَلَى الْخَمْرَةِ` → `عَلَى الْخُمْرَةِ` (hlm. 240, memperbaiki harakat yang mengubah makna dari *khamr* menjadi *khumrah*/tikar kecil)
    - 396: `رَجٌلٌ` → `رَجُلٌ` (hlm. 245)

## Ketidaksesuaian yang tercetak pada PDF (dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 307 | 205–206 | Terjemahan PDF mencetak `Yahudi dan Nasrani`, sedangkan teks Arab mencetak `قَاتَلَ اللهُ الْيَهُودَ` saja (dipertahankan sesuai cetak PDF). |
| 309 | 206 | Cetakan PDF menulis salah ketik `mengharapkah` (dibetulkan menjadi `mengharapkan`). |
| 321 | 211 | Sitasi Indonesia mencetak `Kitab: "Wudhu" (4), Bab: ... (59)`, sedangkan sitasi Arab mencetak `٨ كتاب الصلاة: ٣٤ باب حك المخاط بالحصى من المسجد`. |
| 322 | 212 | Sitasi Arab & Indonesia sama-sama mencetak nomor bab `23` (seharusnya 33 pada Shahih Bukhari). |
| 330 | 214 | Cetakan PDF menulis `Ibnu Umar berkata bahwa Rasulullah, "Apabila...` tanpa kata `bersabda` dan honorifik `ﷺ`. |
| 334 | 215–216 | Sitasi PDF hlm. 216 menulis salah ketik `kedaan duduk` (dibetulkan menjadi `keadaan duduk`). |
| 337 | 217 | Sitasi Indonesia mencetak nomor bab `(59)`, sedangkan sitasi Arab mencetak `٤٥ باب ما يجوز من ذكر الناس`. |
| 339 | 218 | Sitasi Indonesia mencetak nomor bab `(8)`, sedangkan sitasi Arab mencetak `١ باب ما جاء في سجود القرآن وسنتها`. |
| 340 | 218 | Cetakan PDF menulis erratum `Atha' bin Basar` (dibetulkan menjadi `Atha' bin Yasar` sesuai Arab `عَطَاءِ بْنِ يَسَارٍ` dan catatan tindak lanjut sebelumnya). |
| 347 | 221 | Cetakan PDF menulis duplikat `dan dan tidak ada` (dipertahankan sesuai cetak PDF). |
| 355 | 225 | Cetakan PDF merapatkan `KemudianAbuMas'udAl-Ansharimenemuinya` (spasi dipulihkan). |
| 358 | 226 | Teks Arab HTML memuat kalimat tambahan `وَقَالَ: شِدَّةُ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ، فَإِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا عَنِ الصَّلاَةِ` yang tidak tercetak pada PDF hlm. 226 (dipertahankan pada teks Arab aplikasi). |
| 360 | 227 | Sitasi Indonesia mencetak nomor bab `(59)`, sedangkan sitasi Arab mencetak `٩ باب بسط الثوب في الصلاة للسجود`. |
| 365 | 229 | Cetakan PDF menulis salah ketik `hinga` (dipertahankan pembetulan `hingga`). |
| 367 | 230 | Cetakan PDF menulis `naik langit` tanpa kata `ke` (dipertahankan sesuai cetak PDF). |
| 382 | 238 | Cetakan PDF menulis salah ketik `meriwayatakan` (dipertahankan pembetulan `meriwayatkan`). |
| 384 | 239–240 | Cetakan PDF menulis salah ketik `hujun`, `Bukankan`, serta tanda tanya `?` di akhir kalimat pernyataan (dibetulkan sesuai tindak lanjut). |
| 394 | 244 | Cetakan PDF menulis salah ketik `menyakini` (dibetulkan menjadi `meyakini`). |
| 395 | 245 | Sitasi Arab mencetak kitab `٨` (seharusnya `٨٠`), sedangkan sitasi Indonesia sudah tepat `(80)`. |
| 396 | 246–247 | Cetakan PDF menulis `Alah Ta'ala` pada hlm. 247 (dibetulkan menjadi `Allah Ta'ala`), dan sitasi Indonesia mencetak nomor kitab `(21)` sedangkan sitasi Arab mencetak `٦١ كتاب المناقب`. |
| 397 | 247 | Sitasi cetak PDF menulis salah ketik `Bara siapa` (dipertahankan pembetulan `Barang siapa`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/006-pdf-translations.json`, koreksi nomor di `data/verified/006-number-overrides.json`, koreksi Arab di `data/verified/006-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/006-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
