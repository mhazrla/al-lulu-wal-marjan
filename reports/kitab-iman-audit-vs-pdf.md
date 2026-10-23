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
