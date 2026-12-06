# Audit Ulang Bab 7: Kitab Shalat Orang Musafir dan Qashar terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `007` (Bab 7 pada aplikasi / Bab 6 "Shalat Musafir dan Tata Cara Qasharnya" pada cetakan PDF): 87 hadis bernomor 398–484. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 249–288, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 40 halaman cetak PDF (249–288) dirender menjadi gambar PNG dan diperiksa ulang secara visual penuh untuk seluruh 87 hadis (398–484), menggantikan berkas lama (`data/musafir-pdf-translations.json` dan `data/musafir-pdf-arabic-corrections.json`) dengan paket terverifikasi `data/verified/007-*`. Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) dicocokkan terhadap gambar halaman PDF, sementara catatan kaki (1–3) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net baru tidak dilakukan (catatan makna terdahulu tetap terdokumentasi di [laporan Musafir 13 Nov 2026](musafir-audit-vs-pdf.md)). Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-07-musafir-verification.csv).

## Perubahan aplikasi

- **Pengukuhan 2 perbaikan nomor hadis** melalui `data/verified/007-number-overrides.json`: `007.htm:39` → `423` dan `007.htm:74` (`48`) → `448`. Urutan nomor hadis kitab `007` utuh dan berurutan 398–484 tanpa nomor kosong atau duplikat.
- **Pemulihan honorifik `ﷺ`, pemisahan paragraf, dan perapian tanda baca yang terlewat pada salinan lama**:
  - Memulihkan `ﷺ` yang terlewat pada hadis 439 (sitasi bab), 468 (paragraf kedua), dan 484 (paragraf ketiga).
  - Memisahkan paragraf sesuai tata letak cetak PDF pada hadis 429 (jawaban pertama Aisyah), 456 (sabda Nabi), dan 462 (kutipan ayat).
  - Merapikan spasi sitasi `Bab: Akhlak` (462), apostrof lurus `Mas'ud` (464), serta urutan kutip akhir `.'"` (477).
- **16 hadis (17 koreksi) Arab HTML sesuai cetak PDF (`data/verified/007-pdf-arabic-corrections.json`)** — bertambah 13 hadis dari 3 koreksi pada audit lama:
  - 403: `وَامَنُهُ` → `وَآمَنُهُ` (hlm. 250)
  - 406: `إِيمَاءَ` → `إِيمَاءً` (hlm. 252)
  - 407: `حَيْتُ` → `حَيْثُ` (hlm. 252, salah huruf ta menjadi tsa)
  - 418: `أَيَّامِ مِنْ` → `أَيَّامٍ مِنْ` (hlm. 256)
  - 430: `مَا أَلْفَاهُ عِنْدِي` → `مَا أَلْفَاهُ السَّحَرُ عِنْدِي` (hlm. 260, memulihkan kata yang hilang)
  - 438: `عَبَّاسِ` → `عَبَّاسٍ` dan `وَهِيَ خَالَتَهُ` → `وَهِيَ خَالَتُهُ` (hlm. 264)
  - 440: `فَاغْفِرْلي` → `فَاغْفِرْ لِي` (hlm. 266, memulihkan spasi)
  - 447: `حُجْزَةً` → `حُجْرَةً` (hlm. 269, salah huruf zai menjadi ra)
  - 448: `لاَحُلُّوهُ` → `لاَ حُلُّوهُ` (hlm. 269, memulihkan spasi)
  - 450: `فَيَسُب نَفْسَهُ` → `فَيَسُبُّ نَفْسَهُ` (hlm. 271)
  - 457: `عَلَى نَافَتِهِ` → `عَلَى نَاقَتِهِ` (hlm. 274, salah huruf fa menjadi qaf)
  - 463: `بَلَغَتُ` → `بَلَغْتُ` (hlm. 277)
  - 466: `الْقُرْانَ` → `الْقُرْآنَ` (hlm. 279)
  - 468: `أَحْرُفِ فَاقْرَءُوا` → `أَحْرُفٍ فَاقْرَءُوا` (hlm. 279)
  - 477: `ثُمَّ دَخَلَ وَعِنْدِي` → `ثُمَّ دَخَلَ عَلَيَّ وَعِنْدِي` (hlm. 283, memulihkan kata `عَلَيَّ` yang hilang di HTML)
  - 481: `مُوَاجِهَةَ الْعَدُوِّ` → `مُوَاجِهَةُ الْعَدُوِّ` (hlm. 286)

## Ketidaksesuaian yang tercetak pada PDF (dicatat)

Catatan ketidaksesuaian cetak dan makna dari [laporan Musafir sebelumnya](musafir-audit-vs-pdf.md) tetap berlaku, ditambah temuan visual berikut:

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 403 | 250 | Cetakan PDF menulis `keadaaan` (dibetulkan menjadi `keadaan`). |
| 404 | 251 | Sitasi Indonesia mencetak bab `(59)`, sedangkan sitasi Arab mencetak `٤٠` (40). |
| 407 | 252 | Cetakan PDF menulis `fafdhu` (dibetulkan menjadi `fardhu`), serta menulis `Abdullah bin Amir bin Rabi'ah` sedangkan Arab mencetak `عَامِرِ بْنِ رَبِيعَةَ`. |
| 417 | 256 | Teks Arab HTML memuat pembuka sanad Ibnu Abi Laila lebih lengkap dibandingkan cetakan PDF hlm. 256 (dipertahankan pada teks Arab aplikasi). |
| 425–426 | 258–259 | Sitasi Indonesia mencetak Kitab `(81)` (Arab `18`) pada 425 dan Bab `(20)` (Arab `16`) pada 426. |
| 435 | 262 | Sitasi Indonesia mencetak `Kitab: "Iman" (27)` tertukar dengan nomor bab. |
| 457 | 274 | Sitasi Indonesia mencetak Bab `(47)`, sedangkan sitasi Arab mencetak `٤٨` (48). |
| 465 | 278 | Cetakan PDF menulis `mecukupinya` (dipertahankan sesuai cetak PDF). |
| 466 | 279 | Sitasi Indonesia mencetak `Kitab: "Tauhid" (9)`, sedangkan sitasi Arab mencetak `٩٧` (97). |
| 470 | 281 | Cetakan PDF menulis `Al-Musfashal` pada paragraf pertama (dipertahankan sesuai cetak PDF). |
| 477 | 284 | Cetakan PDF menulis `Al-Mismar` (Arab `الْمِسْوَرَ`) dan `rambongan` (dipertahankan sesuai cetak PDF). |
| 482 | 286 | Cetakan PDF menulis `kelompok kadua` (dibetulkan menjadi `kelompok kedua`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/007-pdf-translations.json`, koreksi nomor di `data/verified/007-number-overrides.json`, koreksi Arab di `data/verified/007-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/007-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
