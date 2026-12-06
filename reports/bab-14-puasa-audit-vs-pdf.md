# Audit Bab 14: Kitab Puasa terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `014` (Bab 14 pada aplikasi / Bab 13 "Puasa" pada cetakan PDF): 75 hadis bernomor 652–726. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 397–430, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 34 halaman cetak PDF (397–430) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 75 hadis (652–726). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–10) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-14-puasa-verification.csv).

## Perubahan aplikasi

- **Perbaikan bug fatal pergeseran kolom HTML pada `014.htm:33–36` (`tools/build.mjs`)**:
  - Pada HTML sumber `../01/014.htm` (yang tidak diubah), kolom terjemahan Indonesia pada baris 33–36 tergeser satu baris relatif terhadap kolom Arabnya: baris 33 (judul bab Arab *Mencium Istri...*) memuat judul bab Indonesia *Sahnya Puasa Orang yang Junub*, baris 34 (teks Arab hadis 675) memuat judul bab Indonesia *Mencium Istri...* sehingga salah diklasifikasikan sebagai hadis bernomor `null` (menjadikan jumlah hadis 76 alih-alih 75), baris 35 (teks Arab hadis 676) memuat terjemahan 675, dan baris 36 (judul bab Arab *Sahnya Puasa Orang yang Junub*) memuat terjemahan 676.
  - `parseRows` di `tools/build.mjs` kini mengembalikan keempat sel Indonesia pada `014.htm:33–36` ke pasangan Arabnya secara deterministik sebelum klasifikasi `section`/`hadith`, sehingga baris 33 & 36 menjadi judul bagian yang benar dan baris 34–35 menjadi hadis 675–676 dengan jumlah tepat 75 hadis (652–726).
- **8 perbaikan nomor hadis (`data/verified/014-number-overrides.json`)**:
  - 3 nomor kosong di HTML: `014.htm:13` (`65 Abubakrah...`) → `659`, `014.htm:42` (`680 Ibnu Abbas...` tanpa titik) → `680`, `014.htm:46` (`683 Anas...` tanpa titik) → `683`, dan `014.htm:69` (`700 Muhammad...` tanpa titik) → `700`.
  - 2 nomor salah ketik di HTML: `014.htm:66` (`674.`) → `698`, `014.htm:67` (`675.`) → `699`.
  - **Perbaikan bug fatal pertukaran hadis 718/719 (`014.htm:96` & `014.htm:97`)**: pada HTML sumber, baris 96 memuat teks Arab 718 (`أَنِّي أَسْرُدُ الصَّوْمَ`) tetapi diberi nomor `719.` dan terjemahan 719, sedangkan baris 97 memuat teks Arab 719 (`إِنَّكَ لَتَصُومُ الدَّهْرَ`) tetapi diberi nomor `718.` dan terjemahan 718. Kini keduanya dikembalikan ke nomor dan terjemahan PDF masing-masing (hlm. 425–426).
- **34 terjemahan HTML** diganti dengan penyalinan visual penuh dari PDF; **41 terjemahan PDF lama** diperiksa ulang secara visual dan dibersihkan. Kini 75/75 hadis kitab `014` berlabel sumber PDF dan berurutan 652–726.
- **Pemulihan teks terpotong, kebocoran catatan kaki/Penjelasan, dan artefak OCR**:
  - Membuang kebocoran panjang kotak *Penjelasan* pada hadis 676 serta kebocoran catatan kaki 6 (hadis 689) dan 10 (hadis 708), ditambah penanda angka catatan kaki 1–10.
  - Menyalin penuh 8 hadis yang terlewat penanda ekstraksi OCR (653, 654, 689, 691, 699, 708, 718, 724).
  - Membersihkan artefak OCR berat (`butan`, `Uanganlah`, `Oika`, `Tika`, `Padahai`, `3abir`, `menceia`, `AI-As/ats`, `3umat`, `baiasannya`, `tiduriah`, `bereamaku`, `Laiu`, `sekaiipun`, nomor kitab salah OCR `(50)` → `(30)` pada 713, `(‘\9)` → `(19)` pada 717) serta memulihkan seluruh `ﷺ`.
  - Memperbaiki erratum non-kata cetak PDF yang jelas: `sebaglan` → `sebagian` (682, hlm. 412) dan `Al-Asy'atas` → `Al-Asy'ats` (690, hlm. 414).
- **12 hadis (15 koreksi) Arab HTML sesuai cetak PDF (`data/verified/014-pdf-arabic-corrections.json`)**:
  - 652: `الشَّيَاطيِنُ` → `الشَّيَاطِينُ` (hlm. 397)
  - 656: `النَّبَيُّ` → `النَّبِيُّ` (hlm. 398)
  - 671: `وَيَسْقَينِ` → `وَيَسْقِينِ` (hlm. 405)
  - 673: `مُدَّ بيَ` → `مُدَّ بِيَ` (hlm. 406)
  - 677: `الْحرِثِ` → `الْحَارِثِ` (2x) dan `لَتُقَرِّ عَنَّ` → `لَتُقَرِّعَنَّ` (hlm. 408)
  - 679: `مَا َلأهْلِي` → `مَا لأَهْلِي` (hlm. 410)
  - 695: `أَنَّ النَّبِيِّ` → `أَنَّ النَّبِيَّ` (hlm. 416)
  - 707: `لِلصَّائمِ` → `وَلِلصَّائمِ` (hlm. 420)
  - 714: `الصِّيَامُ` → `الصِّيَامِ` (hlm. 423)
  - 719: `أَيَّامِ` → `أَيَّامٍ` (hlm. 426)
  - 724: `السَّمَاءٍ قَزَعَةَ` → `السَّمَاءِ قَزَعَةً` (hlm. 428)
  - 725: `يُمْسِى` → `يُمْسِي` dan `مُمْتَلِيءٌ` → `مُمْتَلِئٌ` (hlm. 429)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 654 | 398 | Sitasi Arab mencetak `٦٨ كتاب الطلاق` (68), sedangkan sitasi Indonesia mencetak `Kitab: "Talak" (6)`. |
| 663 | 401 | Sitasi Arab mencetak nomor bab `١٧` (17), sedangkan sitasi Indonesia mencetak `(18)`. |
| 677 | 408–409 | Baris pembuka terjemahan PDF menulis `Hadits Aisyah dan Ummu Sulaim:` padahal isi hadis dan teks Arab menyebut `Ummu Salamah`. |
| 678 | 409–410 | Sitasi Arab mencetak nomor bab `٣١` (31) dengan `محاويج` (orang membutuhkan), sedangkan sitasi Indonesia mencetak `(48)` dan menerjemahkannya `berakhlak jelek`. |
| 695 | 416 | Sitasi Arab mencetak nomor bab `٢١` (21), sedangkan sitasi Indonesia mencetak `(69)`. |
| 707 | 420–421 | Baik sitasi Arab (`٦٩ كتاب النفقات: ١٤`) maupun Indonesia mencetak `Kitab: "Nafkah" (69)` (seharusnya Kitab Puasa 30). |
| 720 | 426–427 | Sitasi Arab mencetak `١٩ كتاب التهجد` (Shalat Tahajud), sedangkan sitasi Indonesia mencetak `Kitab: "Puasa" (30)`. |

## Bukti & pemeriksaan ulang

- Nomor hadis terverifikasi disimpan di `data/verified/014-number-overrides.json`, terjemahan di `data/verified/014-pdf-translations.json`, koreksi Arab di `data/verified/014-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/014-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
