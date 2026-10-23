# Product Context

## Purpose

Aplikasi presentasi offline untuk menampilkan koleksi Al-Lu'lu' wal Marjan kepada jamaah melalui proyektor hingga jarak sekitar 20 meter.

## Audience And Task

Operator memilih kitab, membuka bacaan Arab dan terjemahan Indonesia, lalu berpindah layar dengan keyboard selama pembacaan bersama. Jamaah harus dapat mengikuti teks tanpa melihat antarmuka yang padat.

## Constraints

- Berjalan langsung melalui `file://` di Edge atau Chrome tanpa server maupun internet.
- Sumber CHM dan folder ekstraksi `01` tidak boleh diubah.
- Pada desktop, terjemahan tampil di halaman kiri dan Arab di halaman kanan; pada layar sempit keduanya mengalir dalam satu kolom.
- Setiap hadis memakai satu bentang buku utuh. Hadis panjang memperpanjang dokumen dan dibaca dengan scroll, bukan dipotong menjadi subhalaman.
- Warna dan ukuran teks dapat disesuaikan serta disimpan di browser.
- Penyuntingan terjemahan bersifat konservatif dan seluruh perubahan dapat diaudit.

## Success

Seluruh 56 kitab dan 2.875 baris sumber terwakili, setiap pergantian halaman berpindah tepat satu hadis, navigasi keyboard bekerja, dan koreksi teks memiliki laporan sebelum/sesudah.
