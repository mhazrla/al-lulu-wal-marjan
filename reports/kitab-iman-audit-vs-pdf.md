# Audit Kitab Iman terhadap PDF

Rujukan: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 45–128. Sumber Arab aplikasi: `../01/002.htm`.

## Hasil penyelarasan, 24 Oktober 2026

Kitab Iman memuat 129 hadis bernomor 5–133, masing-masing tepat satu kali. Semua terjemahannya kini berasal dari impor teks PDF atau penyuntingan yang merujuk PDF. Hadis 102, 103, dan 115 yang panjang telah disunting dan diberi pemisah paragraf. Sitasi rinci dari PDF dicantumkan pada seluruh hadis. Hasil build data menunjukkan 129 terjemahan berlabel sumber PDF dan tidak ada lagi terjemahan berlabel `HTML extract` dalam Kitab Iman.

Perbedaan yang terkonfirmasi pada pemeriksaan visual PDF dan sudah diperbaiki:

| Hadis | Halaman cetak | Koreksi |
| --- | ---: | --- |
| 5 | 45–46 | Tambahan `رضي الله عنه` pada nama perawi dalam matan Arab. |
| 11 | 50 | Terjemahan dakwah Mu'adz dan sitasi Kitab Zakat diselaraskan. |
| 12 | 51 | Nama perawi dalam Arab diselaraskan, termasuk harakat `ابْنِ`. |
| 29 | 58–59 | Terjemahan `فلا يؤذ جاره` memakai “jangan menyakiti tetangganya”. |
| 64 | 72–73 | Terjemahan ancaman dengan senjata dan nama perawi Arab diselaraskan. |
| 127 | 124 | Hadis yang sebelumnya terbaca sebagai judul dipulihkan. Matan Arab diperbaiki dari bentuk tunggal `جمرة يغلي منها` menjadi bentuk ganda PDF `جمرتان يغلي منهما`; terjemahan memakai ungkapan sandal dari neraka. |
| 133 | 127–128 | Terjemahan mengenai Ya'juj dan Ma'juj serta sitasi diselaraskan. |

Koreksi lain mencakup pemulihan hadis 32 dan 101 dari sumber, penghapusan catatan kaki yang tersisip ke dalam beberapa terjemahan, perbaikan kata OCR yang rusak, serta ukuran Buraq pada hadis 103. Judul bagian dan jarak antarparagraf ditampilkan dengan format yang sama seperti Kitab Mushala.

Koreksi disimpan dalam `tools/iman-corrections.mjs` dan diterapkan oleh `tools/build.mjs` saat `npm run build:data`; hasilnya berada di `data/content.js`.

**Batas verifikasi:** label sumber PDF menyatakan asal terjemahan, bukan bukti kecocokan kata demi kata. Sebagian terjemahan disunting agar enak dibaca, sehingga redaksinya memang tidak selalu identik dengan PDF. Teks Arab PDF tidak dapat dibandingkan otomatis karena lapisan teksnya terurai menjadi aksara Latin yang rusak. Empat koreksi Arab di atas telah diperiksa secara visual; pemeriksaan visual kata demi kata untuk seluruh 129 matan Arab belum selesai. Karena itu, laporan ini belum menyatakan seluruh Arab dan terjemahan identik dengan PDF.

## Audit kata demi kata, 25 Oktober 2026

PDF yang diperiksa memiliki SHA-256 `ED754131B9EE6CA7FD60DCDE913F8C7C38748A9FC1FA50FBE200EA00083CEBBF`. Antrean audit per hadis berada di `reports/kitab-iman-verification.csv`; angka kemiripan OCR di sana hanya membantu memilih urutan pemeriksaan dan **bukan** status lulus.

PDF ini berupa halaman bergambar dengan lapisan OCR (`GlyphLessFont`), bukan teks Arab digital yang bisa disalin akurat. OCR Arab dicoba dengan PaddleOCR dan EasyOCR pada halaman 45. Keduanya dapat membaca sebagian urutan kalimat, tetapi salah mengenali huruf dan harakat. Karena itu, OCR Arab tidak dapat mengesahkan kesamaan matan. Lapisan OCR PDF untuk bahasa Indonesia lebih terbaca, tetapi tetap mengandung salah baca seperti `Nabl`, `Dibril`, dan tanda kutip yang hilang.

| Hadis | Temuan yang diperiksa pada gambar PDF | Status |
| --- | --- | --- |
| 5 | Tiga tanda kurung dalam terjemahan halaman 45–46 hilang dari aplikasi. | Diperbaiki; pemeriksaan akhir Arab dan terjemahan masih diperlukan. |
| 21 | PDF halaman 56 menulis “60 lebih cabangnya”, sedangkan aplikasi menuliskan bilangannya dengan huruf. | Bilangan pada terjemahan disamakan dengan PDF; harakat Arab belum diaudit penuh. |
| 23 | Pada halaman 56, matan PDF memakai harakat lebih lengkap, misalnya pada `عِمْرَانَ` dan `الْحَيَاءُ`, daripada teks Arab aplikasi yang semula diambil dari HTML. | Bukti bahwa kesamaan huruf saja belum cukup; harakat Arab perlu ditranskripsi dan dibandingkan secara visual. |
| 49 | Terjemahan PDF halaman 65–66 memakai “sering mengomel dan mengeluhkan suami” untuk `تُكْثِرْنَ اللَّعْنَ وَتَكْفُرْنَ الْعَشِيرَ`. [Sahih Bukhari 304](https://sunnah.com/bukhari:304) menampilkan matan itu dan menerjemahkannya sebagai sering melaknat serta tidak mensyukuri suami. | Aplikasi mengikuti terjemahan PDF; dugaan salah terjemah dicatat. Matan dan harakat belum diaudit penuh. |
| 55 | Terjemahan PDF halaman 69 memakai “sumpah palsu” untuk `شهادة الزور`. [Matan Bukhari di Dorar](https://dorar.net/hadith/sharh/2992) menyebut kesaksian palsu, sesuai judul bab PDF “persaksian palsu”. | Aplikasi masih mengikuti terjemahan PDF; kesalahan makna dicatat. Matan dan harakat belum diaudit penuh. |
| 60 | Terjemahan aplikasi merangkum dialog berulang dan menghilangkan ucapan penutup Abu Dzar pada halaman 70–71. | Dialog dan ucapan penutup dipulihkan dari PDF; matan dan harakat belum diaudit penuh. |
| 61 | Aplikasi menghilangkan alternatif nama perawi “Miqdad bin Amru Al-Kindi” pada halaman 71. | Nama dan dialog dipulihkan dari PDF; matan dan harakat belum diaudit penuh. |
| 74 | Aplikasi memparafrasekan keterangan harta rampasan, anak panah, dan tali sandal pada halaman 79. | Rincian terjemahan dipulihkan dari PDF; matan dan harakat belum diaudit penuh. |
| 92 | Aplikasi memparafrasekan ucapan tentang Ibrahim, Luth, dan Yusuf pada halaman 89. | Redaksi terjemahan utama dipulihkan dari PDF; matan dan harakat belum diaudit penuh. |
| 102 | Versi aplikasi sebelumnya meringkas dialog dan urutan Isra pada halaman 97–98. | Narasi lengkap dipulihkan; pemeriksaan akhir kata demi kata masih diperlukan. |
| 103 | Terjemahan PDF halaman 101 mencetak “bentuknya seperti kubah dengan daun jendelanya”, sedangkan Arabnya menyebut `نبقها` (buahnya) dan `ورقها` (daunnya). [Sahih Bukhari 3207](https://sunnah.com/bukhari:3207) juga menyebut buah dan daun. | Aplikasi mengikuti redaksi PDF; dugaan salah terjemah dicatat. Terjemahan panjang masih perlu pemeriksaan kata demi kata. |
| 106 | Terjemahan PDF halaman 103 memakai “lelaki yang gagah” untuk gambaran Musa, sementara catatan kaki pada halaman yang sama menjelaskan `ضرب` sebagai “kurus”. | Aplikasi mengikuti redaksi PDF. Pertentangan internal PDF dicatat; pemeriksaan akhir matan masih diperlukan. |
| 108 | Terjemahan aplikasi memparafrasekan gambaran Isa dan Dajjal pada halaman 104. Kata Arab `آدم` diterangkan sebagai “coklat” pada catatan kaki, tetapi warna itu tidak disebut dalam terjemahan utama PDF. | Aplikasi mengikuti terjemahan utama PDF, tanpa menambah warna dari catatan kaki; matan dan harakat belum diaudit penuh. |
| 115 | Terjemahan PDF halaman 112–113 melompat dari iman seberat dinar ke seberat atom. Matan Arab mencantumkan tahap setengah dinar. Arab PDF halaman 111 juga mencetak `بالجسم`, sedangkan [Sahih Bukhari 7439](https://sunnah.com/bukhari:7439) mencetak `بالجسر` dan mencantumkan setengah dinar. | Aplikasi mengikuti redaksi PDF pada kedua bahasa. Narasi panjang disalin ulang dari gambar halaman 111–113; pemeriksaan akhir kata, tanda baca, Arab, dan harakat masih diperlukan. |
| 118 | Versi aplikasi sebelumnya merangkum ucapan Adam, Nuh, Ibrahim, Musa, dan Isa yang tercetak pada halaman 115–116. | Ucapan masing-masing dipulihkan mengikuti PDF; pemeriksaan akhir kata, tanda baca, Arab, dan harakat masih diperlukan. |

Jumlah hadis yang dapat dinyatakan identik Arab dan terjemahannya setelah pemeriksaan menyeluruh masih **0 dari 129**. Koreksi dan skor OCR tidak dihitung sebagai bukti kesamaan. Status ini akan dinaikkan per hadis setelah teks Arab, harakat, terjemahan, dan sitasi dibandingkan langsung dengan halaman PDF.

Keputusan redaksi: jika terjemahan PDF bertentangan dengan matan Arab atau sumber hadis lain, teks aplikasi tetap mengikuti PDF. Kesalahan tersebut dicatat di laporan ini. Sebutan “sumber PDF” dalam data aplikasi berarti asal penyuntingan, **bukan** tanda lolos audit identik.
