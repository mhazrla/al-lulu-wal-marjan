# Pemeriksaan daftar konsolidasi Kitab Iman

Rujukan yang dibandingkan: `Bab_1_Iman_129_Hadis_Daftar_Konsolidasi_Dengan_Status.txt`, `data/content.js`, dan PDF `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ED754131B9EE6CA7FD60DCDE913F8C7C38748A9FC1FA50FBE200EA00083CEBBF`). Perbandingan otomatis untuk hadis 5–133 ada di `reports/kitab-iman-vs-konsolidasi.csv`. Skor kemiripan hanyalah antrean pemeriksaan, bukan bukti terjemahan benar.

**Kesimpulan sementara: aplikasi belum dapat dinyatakan benar seluruhnya.** File konsolidasi sendiri menyatakan hanya 4 teks Arab berasal dari edisi digital kitab bernomor sama, 14 diambil dari audit Dorar awal, dan 111 belum memiliki salinan aman. Terdapat 59 tautan Dorar dalam file itu; tautan tersebut belum semuanya dicocokkan redaksinya. Pemeriksaan visual lengkap Arab, harakat, dan terjemahan masih 0 dari 129 hadis menurut `reports/kitab-iman-verification.csv`.

## Temuan pada aplikasi yang diperbaiki

| Hadis | PDF tercetak | Temuan dan tindakan |
| ---: | ---: | --- |
| 15 | 52 | Aplikasi mengganti “mengucapkan” dengan “bersaksi”, “harta dan jiwa” dengan “darah dan harta”, serta menambah “hak Islam”. Terjemahan dikembalikan ke redaksi PDF. [Dorar](https://dorar.net/hadith/sharh/3106) memuat riwayat sejenis, tetapi tidak digunakan untuk mengganti redaksi cetakan. |
| 35 | 60 | Sitasi aplikasi mengandung artefak OCR `"Hukum-Hukum"{9 3)`; diperbaiki menjadi `(93)`. |
| 53 | 67–68 | Aplikasi menambahkan “di sisi Allah” dan memparafrasekan dialog. Teks PDF dipulihkan. [Dorar](https://dorar.net/hadith/sharh/15388) juga memuat varian Bukhari yang memakai `عند الله`; ini tidak membuktikan bahwa tambahan tersebut ada pada cetakan PDF. |
| 94 | 90 | Rincian “memperlakukannya dengan baik” dan pengajaran yang baik hilang dari aplikasi. Dipulihkan sesuai PDF dan [matan Bukhari pada Dorar](https://dorar.net/hadith/sharh/7283). |
| 95 | 90–91 | Diksi aplikasi berbeda dari PDF, termasuk “menghapus jizyah” versus “membebaskan jizyah”. Aplikasi kini mengikuti PDF; [Dorar](https://dorar.net/hadith/sharh/14972) menampilkan `يضع الجزية` dan varian yang lebih panjang daripada cetakan ini. |
| 101 | 95–96 | Aplikasi meringkas empat arah pandangan Nabi menjadi satu kalimat dan menghilangkan sebagian bingkai dialog. Narasi dipulihkan dari PDF. |
| 103 | 101 | Dialog Musa dan tahapan pengurangan salat diringkas pada aplikasi. Bagian itu dipulihkan dari PDF. Bagian Sidratul Muntaha masih perlu audit akhir; dugaan kesalahan terjemahan PDF sudah dicatat dalam `reports/kitab-iman-audit-vs-pdf.md`. |
| 117 | 114–115 | Pengulangan perintah masuk surga diringkas. Narasi dipulihkan dari PDF. |
| 124 | 122–123 | Ada simbol perawi rusak dan artefak `© S&jgi.` setelah terjemahan Al-Lahab: 1. Keduanya dihapus dan sitasi diselaraskan. |
| 128 | 124 | Aplikasi menghilangkan keterangan naskah Muhammad bin Ja'far serta rincian silaturahmi. Dipulihkan sesuai PDF. [Dorar](https://dorar.net/hadith/sharh/6106) menunjukkan bahwa keterangan naskah dan kalimat silaturahmi berada dalam jalur tambahan riwayat Bukhari 5990. |
| 129 | 124–125 | Aplikasi menghilangkan keterangan kain wol Ukkasyah dan meringkas permintaan kedua. Dipulihkan sesuai PDF; [Dorar](https://dorar.net/hadith/sharh/26254) menampilkan redaksi Bukhari 5811 yang bersesuaian. |

Semua entri di atas masih berstatus draf penyelarasan; status “identik” baru dapat diberikan setelah pemeriksaan kata, tanda baca, teks Arab, dan harakat selesai.

## Kesalahan pada file konsolidasi yang tidak disalin ke aplikasi

| Hadis | Masalah di file konsolidasi | Kondisi aplikasi |
| ---: | --- | --- |
| 22 | Terjemahan berhenti pada “Biarkan ia,”. | Kalimat lengkap tersedia. |
| 29 | Awal sabda terulang dan klausa “jangan menyakiti tetangganya” hilang. | Ketiga klausa sabda tercantum lengkap. |
| 55 | Penjelasan catatan kaki tercampur di tengah hadis dan memecah kata “bersabda”. | Narasi hadis utuh; [redaksi Anas pada Dorar](https://dorar.net/hadith/sharh/2992) mendukung isi pokoknya. |
| 94 | Terjemahan berhenti pada “Maka, baginya dua”. | Akhir “dua pahala” sudah dipulihkan. |
| 118 | Terjemahan berhenti pada “ditahan oleh Al-”. | Akhir “Al-Qur'an” tersedia. |
| 124 | Terjemahan berhenti pada “(Al-Lahab:”. | Ayat dan sitasi sudah lengkap. |

## Cara membaca tautan Dorar

Tautan yang memetakan tema atau perawi belum cukup untuk menyatakan redaksinya identik. Contoh hadis 5: [halaman Dorar](https://dorar.net/h/RZLtWDoB?osoul=1) menampilkan ringkasan yang menyebut `وكتبه`, sedangkan teks Bukhari 50 dalam bagian “أصول الحديث” pada halaman yang sama tidak menyebutnya. Untuk hadis 128 dan 129, halaman syarah memuat beberapa jalur; pembanding yang relevan adalah teks Bukhari 5990 dan 5811 di dalam halaman tersebut.

Pada hadis 105 ada perbedaan subjek yang perlu diteliti lagi. PDF halaman 103 menulis “Beliau menceritakan” mengenai tulisan di dahi Dajjal, sedangkan aplikasi menulis “Mereka mengatakan”. [Bukhari 3355 dan Muslim 166 di Dorar](https://dorar.net/h/AMkFz1MK?osoul=1) menampilkan redaksi yang berbeda pada bagian ini. Keduanya menyebut orang-orang membicarakan Dajjal kepada Ibnu Abbas, lalu Ibnu Abbas berkata ia tidak pernah mendengar Nabi menyebut bagian tersebut. Ini belum cukup untuk mengesahkan salah satu subjek dalam terjemahan aplikasi atau PDF; hadis 105 tetap terbuka untuk pemeriksaan matan yang tepat.

Pada hadis 55, PDF halaman 69 menerjemahkan `شهادة الزور` sebagai “sumpah palsu”. [Matan Bukhari di Dorar](https://dorar.net/hadith/sharh/2992) menunjukkan arti “kesaksian palsu”. Aplikasi masih memakai redaksi PDF; temuan ini juga dicatat dalam `reports/kitab-iman-audit-vs-pdf.md`.

Audit lanjutan perlu memeriksa setiap matan aplikasi langsung terhadap gambar PDF, lalu memakai redaksi Bukhari/Muslim yang tepat di Dorar untuk menilai makna. Keputusan sebelumnya untuk mengikuti terjemahan PDF ketika PDF keliru masih diterapkan pada perubahan di atas; kesalahan makna yang diketahui dicatat dalam laporan audit sebelumnya.
