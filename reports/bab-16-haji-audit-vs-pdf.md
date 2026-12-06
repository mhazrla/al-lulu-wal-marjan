# Audit Bab 16: Kitab Haji terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `016` (Bab 16 pada aplikasi / Bab 15 "Haji" pada cetakan PDF): **153 hadis** bernomor **731–883**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **433–518** (86 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 86 halaman cetak PDF (433–518) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 153 hadis (731–883). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–31) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-16-haji-verification.csv).

## Perubahan aplikasi

- **Perbaikan 3 bug fatal struktural pada `016.htm` (`tools/build.mjs`)**:
  - **Pemulihan hadis 847 yang hilang dan pembuangan baris korup `016.htm:172`**: pada HTML sumber `../01/016.htm` (yang tidak diubah), baris 172 antara hadis 844 dan 845 berisi sel Indonesia kosong dengan potongan Arab hadis 900 dari Kitab Nikah (`حديث أَنَسٍ أَنَّ رَسُولَ اللهِ صلى الله عليه وسلم، غَزَا خَيْبَرَ ...`), sedangkan hadis **847** (`حَدِيثُ ابْنِ عُمَرَ ... لاَ تُسَافِرُ الْمَرْأَةُ ثَلاَثًا إِلاَّ مَعَ ذِي مَحْرَمٍ`, PDF hlm. 498) sama sekali tidak tercantum antara judul bab mahram (baris 176) dan hadis 848 (baris 177). `parseRows` kini membuang baris nyasar 172 dan memulihkan hadis 847 (Arab + sitasi Arab + terjemahan PDF hlm. 498) tepat setelah baris 176, sehingga total hadis Kitab Haji menjadi utuh 153 hadis (731–883) dan total hadis aplikasi menjadi tepat 1906 dengan `parsedEntries + excludedRows === sourceRows` (2873 + 2 = 2875).
  - **Perbaikan pertukaran sel Indonesia pada `016.htm:215–218` (hadis 874/875 dan 2 judul babnya)**: pada HTML sumber, baris 215 (Arab 874 Zaid bin Tsabit) dipasangkan dengan terjemahan 875 (Sa'ad bin Abi Waqqash) dan baris 217 (Arab 875 Sa'ad bin Abi Waqqash) dipasangkan dengan terjemahan 874 (Zaid bin Tsabit), demikian pula judul bab baris 216 (`من أراد أهل المدينة بسوء`) dan 218 (`الترغيب في المدينة`) tertukar sel Indonesianya. `parseRows` menukar kembali keempat sel Indonesia tersebut ke pasangan Arabnya.
  - **Perbaikan pertukaran sel Indonesia pada `016.htm:229–232` (hadis 882/883 dan 2 judul babnya)**: pada HTML sumber, baris 229/231 (judul bab 3 masjid vs Masjid Quba') dan baris 230/232 (Arab 882 Abu Hurairah vs Arab 883 Ibnu Umar) tertukar sel Indonesianya sehingga hadis terakhir tampak bernomor 882 alih-alih 883. `parseRows` menukar kembali keempat sel Indonesia tersebut ke pasangan Arabnya.
- **3 perbaikan nomor hadis (`data/verified/016-number-overrides.json`)**:
  - `016.htm:155` (`833 Abuhurairah...` tanpa titik) → `833`
  - `016.htm:199` (`S62. Anas...` salah ketik huruf `S`) → `862`
  - `016.htm:219` (`676. Sufyan...` salah ketik angka `6`) → `876`
- **87 terjemahan HTML** diganti dengan penyalinan visual penuh dari PDF; **65 terjemahan PDF lama** diperiksa ulang secara visual dan dibersihkan (memulihkan awal kalimat terpotong pada 851, memperbaiki duplikasi awal kalimat pada 852, membuang artefak OCR `$`, `®`, `§`, `£`, `©`, `<`, `{`, `\`, `^`, serta penanda catatan kaki 1–31); dan **1 hadis hilang (847)** dipulihkan penuh dari PDF. Kini 153/153 hadis kitab `016` berlabel sumber PDF dan berurutan 731–883.
- **Perbaikan erratum non-kata/tanda baca cetak PDF yang jelas**:
  - `Duhulu` → `Dahulu` (764, hlm. 455), `manasaik` → `manasik` (768, hlm. 458), `meneyembelih` → `menyembelih` (771, hlm. 460), `Ibnu umar` → `Ibnu Umar` (794, hlm. 472), `manandainya` → `menandainya` (831, hlm. 490), `kepda` → `kepada` (852, hlm. 501), `Akhlak-akhlat` → `Akhlak-akhlak` (858, hlm. 503), `Madinah,.` → `Madinah,` (864, hlm. 509).
- **22 hadis (34 koreksi) Arab HTML sesuai cetak PDF (`data/verified/016-pdf-arabic-corrections.json`)**:
  - 734: `َلاهْلِ الْمَدِينَةِ` → `لِأَهْلِ الْمَدِينَةِ`, `مِنْ غَيْرٍ أَهْلِهِنَّ` → `مِنْ غَيْرِ أَهْلِهِنَّ` (hlm. 435)
  - 738: `أُنْ أَصْبُغَ بِهَا` → `أَنْ أَصْبُغَ بِهَا` (hlm. 437)
  - 744: `قَايِلٌ` → `قَائِلٌ` (hlm. 440)
  - 750: memulihkan `قَالَ كَعْبٌ:` yang terlewat sebelum `فَنَزَلَتْ فِيَّ` (hlm. 444)
  - 755: `الَّذيِنَ` → `الَّذِينَ` (hlm. 447)
  - 758: `َلاصْحَابِهِ` → `لِأَصْحَابِهِ`, `َلأصْحَابِكَ` → `لِأَصْحَابِكَ`, `فَلَمْ تَكُنْ لَهُمْ عُمْرَةً` → `فَلَمْ تَكُنْ لَهُمْ عُمْرَةٌ` (hlm. 449)
  - 761: `مِنَ النِّسَاءَ` → `مِنَ النِّسَاءِ`, `وَيَقُولَ جَابِرٌ` → `وَيَقُولُ جَابِرٌ` (hlm. 452)
  - 764: `الْجَاهِلَيَّةِ` → `الْجَاهِلِيَّةِ` (hlm. 454)
  - 772: `عَلَى ذلِكِ` → `عَلَى ذلِكَ` (hlm. 460)
  - 776: `وَفَلاَنٌ` → `وَفُلاَنٌ` (hlm. 464)
  - 789: `عَائَشَةَ` → `عَائِشَةَ` (hlm. 470)
  - 792: `يَنْزِلِ` → `يَنْزِلُ` (hlm. 471)
  - 799: `يُقَبِّلَكَ` → `يُقَبِّلُكَ` (hlm. 474)
  - 803: `َلأحَدٍ` → `لِأَحَدٍ`, `مَنْ أَهْلِ الْعِلْمِ` → `مِنْ أَهْلِ الْعِلْمِ`, `مَمَّنْ` → `مِمَّنْ`, `بِالْجَاهِلَيَّةِ` → `بِالْجَاهِلِيَّةِ` (hlm. 476)
  - 804: `َلانَسِ` → `لِأَنَسِ`, `َلأَنَّهَا` → `لِأَنَّهَا`, `الْجَاهِلَيَّةِ` → `الْجَاهِلِيَّةِ` (hlm. 477)
  - 811: `بِغِيْرِ` → `بِغَيْرِ` (hlm. 481)
  - 813: `لَيْلَةَ جَمَعٍ` → `لَيْلَةَ جَمْعٍ` (hlm. 482)
  - 843: `لِيُدْخِلُوا مِنْ شَاءُوا` → `لِيُدْخِلُوا مَنْ شَاءُوا`, `بِالْجَاهِلَيَّةِ` → `بِالْجَاهِلِيَّةِ` (hlm. 496)
  - 857: `َلانَّهُمَا` → `لِأَنَّهُمَا` (hlm. 503)
  - 859: `َلأحَدٍ` → `لِأَحَدٍ` (hlm. 503)
  - 861: `َلأحَدٍ` → `لِأَحَدٍ` (2x), `َلأبِي شَاهٍ` → `لِأَبِي شَاهٍ` (hlm. 506)
  - 865: `َلأنَسٍ` → `لِأَنَسٍ` (hlm. 509)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 733 | 434 | Terjemahan PDF mencetak `memasukkan kepadanya.` (seharusnya `kepalanya`). |
| 750 | 444 | Sitasi Arab mencetak bab `٣٢` (32), sedangkan sitasi Indonesia mencetak `(5)`. |
| 754 | 446 | Terjemahan PDF mencetak nama `Dhubabah binti Zubair` (seharusnya `Dhuba'ah`). |
| 759 | 451 | Paragraf 3 mencetak `Aisyah menjawab, 'Benar.'` padahal konteks dialog Arab adalah Shafiyyah. |
| 765 | 455 | Terjemahan PDF mencetak perawi `Jabir bin Muth'im` (seharusnya `Jubair bin Muth'im`). |
| 767 | 456–457 | Sitasi Arab mencetak bab `٣٣` (33), sedangkan sitasi Indonesia mencetak `(59)`. |
| 772 | 461 | Terjemahan PDF mencetak kurung penutup tunggal `diri Rasulullah).` tanpa kurung pembuka. |
| 783 | 467 | Sitasi Indonesia mencetak `'Usyaifah` (seharusnya `'Usyairah`). |
| 786 | 468–469 | Sitasi Arab mencetak bab `٤` (4), sedangkan sitasi Indonesia mencetak `(3)`. |
| 787 | 469 | Terjemahan PDF mencetak `keluar dari Mekah ... masuk ke Mekah` padahal Penjelasan menyebut `Madinah`. |
| 796 | 473 | Terjemahan PDF tidak menutup tanda kutip pada akhir hadis (`musyrikin.`). |
| 798 | 473 | Terjemahan PDF mencetak `Abu Tsa'tsa'` (seharusnya `Abu Asy-Sya'tsa'`). |
| 802 | 475 | Sitasi Indonesia mencetak `dalam hari` (seharusnya `dalam haji`). |
| 821 | 486 | Sitasi Arab mencetak kitab `٤` (4), sedangkan sitasi Indonesia mencetak `Kitab: "Wudhu" (18)`. |
| 825 | 488 | Sitasi Arab mencetak kitab `٣٥` (35), sedangkan sitasi Indonesia mencetak `(25)`. |
| 830 | 490 | Sitasi Arab mencetak kitab `٢٥` (25), sedangkan sitasi Indonesia mencetak `(35)`. |
| 833, 834, 857, 868 | 492, 503, 511 | Tanda kutip penutup tunggal di akhir paragraf/hadis sesuai cetakan PDF. |
| 836 | 493 | Sitasi Arab mencetak kitab `٦` (6), sedangkan sitasi Indonesia mencetak `Kitab: "Haid" (2)`. |
| 837 | 493 | Sitasi Arab mencetak bab `١٥١` (151), sedangkan sitasi Indonesia mencetak `(103)`. |
| 838 | 494 | Sitasi Indonesia menerjemahkan `السواري` (tiang-tiang) menjadi `pasukan berkuda`. |
| 843 | 496–497 | Sitasi Arab mencetak kitab `٣٠` (30), sedangkan sitasi Indonesia mencetak `(25)`. |
| 850 | 499–500 | Sitasi Arab mencetak bab `١٤` (14), sedangkan sitasi Indonesia mencetak `(140)`. |
| 860 | 505–506 | Paragraf 1 mencetak `Abu Syuraih`, sedangkan paragraf 3 mencetak `Abu Syuraij` (2x). |
| 862 | 507 | Sitasi Arab mencetak kitab `٢٨` (28) dan `بغير إحرام` (tanpa ihram), sedangkan Indonesia mencetak `(38)` dan `dalam keadaan ihram`. |
| 866 | 510 | Sitasi Arab mencetak bab `٥٣` (53), sedangkan sitasi Indonesia mencetak `(35)`. |
| 870 | 512 | Sitasi Arab mencetak `٨٠ كتاب الدعوات` (Doa-doa), sedangkan Indonesia mencetak `Kitab: "Keutamaan Madinah" (29)`. |
| 876, 877 | 515–516 | Sitasi Indonesia menerjemahkan `من رغب عن المدينة` (membenci/meninggalkan Madinah) menjadi `Orang yang cinta Madinah`. |
| 878 | 516 | Terjemahan PDF menyingkat perawi menjadi `Zaid Al-Mâziniy` (teks Arab: `Abdullah bin Zaid Al-Mazini`). |

## Bukti & pemeriksaan ulang

- Nomor hadis terverifikasi disimpan di `data/verified/016-number-overrides.json`, terjemahan di `data/verified/016-pdf-translations.json`, koreksi Arab di `data/verified/016-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/016-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
