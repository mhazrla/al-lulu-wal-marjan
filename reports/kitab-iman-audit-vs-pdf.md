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
