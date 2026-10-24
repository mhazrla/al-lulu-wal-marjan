# Tinjauan terjemahan dan tampilan Kitab Iman

Rujukan: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, terutama halaman cetak 45–128, dan teks Arab pada sumber aplikasi.

Kitab Iman kini memuat 129 hadis bernomor 5–133 tanpa nomor yang hilang. Nomor 32 dan 101 dipulihkan dari teks sumber. Hadis 127 sebelumnya salah terbaca sebagai judul bab karena penanda HTML di baris yang sama; kini ia menjadi hadis di bawah judul "Penghuni neraka yang paling ringan siksanya".

## Koreksi isi yang utama

| Hadis | Koreksi |
| --- | --- |
| 15, 53, 92 | Teks hasil OCR PDF yang tanda kutip atau katanya rusak disusun ulang berdasarkan PDF dan teks Arab. |
| 49, 60, 74, 95 | Catatan kaki PDF yang tersisip ke narasi dibuang, lalu terjemahan lengkap dipulihkan. |
| 61, 94, 106, 108 | Awal hadis yang terpotong atau berisi aksara hasil OCR dipulihkan. |
| 103 | Ukuran Buraq diluruskan sesuai teks Arab: lebih besar dari keledai dan lebih kecil dari bagal. |
| 114–115 | Keterangan tentang melihat bulan, matahari, dan Allah dirapikan; salah terjemah "silau" diganti dengan "kesulitan melihat" pada hadis 115. |
| 127 | Teks Arab dan terjemahan yang sebelumnya tersimpan sebagai judul bab dipulihkan sebagai hadis. |

Salah ketik OCR lain yang jelas juga diperbaiki secara khusus untuk Kitab Iman. Judul-judul bagian diseragamkan menjadi `BAB:` dengan ejaan dan kapitalisasi yang rapi. Pada pembaca, nomor cetak di awal terjemahan dihilangkan karena nomor hadis sudah ada di kepala halaman. Narasi panjang dipisah pada batas kalimat, sitasi ditaruh pada paragraf tersendiri, dan setiap paragraf diberi jarak satu baris kosong seperti Kitab Mushala.

Koreksi tetap berada di `tools/iman-corrections.mjs` dan dihasilkan ulang ke `data/content.js` oleh `npm run build:data`. Peninjauan ini memperbaiki kesalahan yang ditemukan; belum menyatakan seluruh 129 terjemahan sudah identik kata demi kata dengan PDF.

## Verifikasi lanjutan, 24 Oktober 2026

Pemeriksaan ulang terhadap data aplikasi, ekstraksi teks PDF, dan tampilan halaman PDF menghasilkan kesimpulan tegas: **teks Kitab Iman di aplikasi belum sama seluruhnya dengan PDF**.

- Aplikasi mempunyai 129 hadis bernomor 5–133. Semua nomor itu ada tepat sekali. Ekstraksi teks PDF menemukan judul untuk 127 nomor; judul hadis 19 dan 111 tidak terbaca oleh pola karena mutu lapisan teks PDF, sehingga angka 127 bukan bukti dua hadis hilang dari PDF.
- Dari 129 terjemahan di aplikasi, 64 berlabel sumber PDF dan 65 masih berlabel `HTML extract`. Label PDF menyatakan asal data impor atau koreksi, bukan hasil verifikasi visual kata demi kata. Sebanyak 35 dari 64 terjemahan berlabel PDF telah berubah dari teks impor karena koreksi atau penyuntingan; dua lainnya (5 dan 127) dimasukkan secara manual.
- Teks Arab seluruh Kitab Iman berasal dari HTML lokal `../01/002.htm`. Lapisan teks Arab dalam PDF terurai menjadi aksara Latin yang rusak ketika diekstraksi; pemeriksaan Arab membutuhkan pembacaan halaman PDF secara visual.

| Hadis | Halaman PDF | Temuan yang dikonfirmasi dari tampilan PDF |
| --- | ---: | --- |
| 5 | 45–46 | PDF membuka matan Arab dengan `حديث أبي هريرة رضي الله عنه قال`, sedangkan aplikasi membuka dengan `حديث أبي هُرَيْرَةَ قال`. Lafaz `رضي الله عنه` pada perawi tidak ada di matan aplikasi. Nomor cetak PDF juga tidak disalin ke matan karena nomor ditampilkan terpisah di antarmuka. |
| 11 | 50 | Terjemahan aplikasi memakai redaksi HTML lama, antara lain “tauhid dalam beribadat kepada Allah”, dan hanya mencantumkan `(Bukhari, Muslim)`. PDF memakai “beribadah kepada Allah” serta sitasi Bukhari, Kitab Zakat (24), bab tentang harta terbaik untuk zakat (41). Isi pokoknya serupa, tetapi teks dan sitasinya tidak sama. |
| 29 | 58–59 | Terjemahan PDF berbunyi “jangan menyakiti tetangganya”; aplikasi berbunyi “jangan mengganggu tetangganya”. Matan Arab aplikasi memakai `فلا يؤذ جاره`, yang sejalan dengan redaksi PDF. Sitasi aplikasi juga hanya `(Bukhari, Muslim)`, sedangkan PDF mencantumkan kitab dan bab. |
| 64 | 72–73 | PDF menerjemahkan `من حمل علينا السلاح فليس منا` dengan “Barang siapa yang mengacungkan senjata memerangi kami maka ia bukan dari golongan kami.” Aplikasi memakai “Siapa yang menyerang kami dengan senjata maka bukan dari ummatku.” Redaksi dan sitasinya berbeda. |
| 127 | 124 | PDF memakai ungkapan “kedua telapak kakinya dipakaikan sandal (dari neraka), kemudian otaknya mendidih”; aplikasi memakai “di bawah telapak kakinya diletakkan bara api hingga otaknya mendidih”. Matan Arab menyebut dua bara (`جمرتان`), sehingga redaksi aplikasi tampak mengikuti makna Arab, tetapi **tidak identik** dengan terjemahan PDF. |
| 133 | 127–128 | Terjemahan aplikasi masih memakai redaksi HTML dan sitasi singkat `(Bukhari, Muslim)`. PDF menuliskan narasi yang lebih jelas tentang Ya'juj dan Ma'juj serta rujukan Bukhari, Kitab Padang Mahsyar (81), bab 51. |

Pemeriksaan visual ini memastikan adanya perbedaan, tetapi **tidak mengesahkan 123 hadis lain sebagai cocok**. Belum ada perbandingan visual kata demi kata untuk seluruh terjemahan dan matan Arab 129 hadis. Karena mutu ekstraksi Arab PDF buruk, pengesahan penuh harus dilakukan pada halaman hasil render, satu hadis demi satu hadis.
