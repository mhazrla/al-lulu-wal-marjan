# Tindak lanjut terjemahan Kitab Mushala

Rujukan: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 201–247. Kitab Mushala di aplikasi memuat 100 hadis, nomor 298–397. [Audit sebelumnya](mushala-audit-vs-pdf.md) mencatat 38 perbedaan terjemahan terhadap PDF yang sudah diperbaiki pada 9 Oktober 2026; audit itu belum menyatakan seluruh kata pada 100 hadis identik.

## Errata yang dibetulkan pada 23 Oktober 2026

| Hadis | Halaman PDF | Temuan | Teks aplikasi sekarang |
| --- | ---: | --- | --- |
| 340 | 218 | Terjemahan cetak menulis “Atha' bin Basar”, sedangkan teks Arab pada halaman yang sama menulis `عطاء بن يسار`. Aplikasi juga keliru memakai ﷺ setelah nama Zaid bin Tsabit. | “Atha' bin Yasar”; “Zaid bin Tsabit r.a.” |
| 382 | 237–238 | PDF mencetak salah ketik “meriwayatakan”. | “meriwayatkan” |

Kedua pembetulan disimpan di `data/mushala-pdf-visual-corrections.json`, lalu `data/pdf-translations.json` dan `data/content.js` dibangun ulang. Keduanya adalah errata yang disengaja terhadap ejaan PDF, bukan klaim bahwa semua terjemahan dalam PDF telah disunting ulang.

## Pemeriksaan lanjutan pada 23 Oktober 2026

Pemeriksaan ulang menemukan lima nomor lain dengan kesalahan salin atau cetak yang jelas. Semuanya telah dibetulkan dalam data aplikasi:

| Hadis | Halaman cetak | Koreksi |
| --- | ---: | --- |
| 302 | 203 | Rujukan kedua `Al-Baqarah: 1 44` menjadi `Al-Baqarah: 144`; rujukan pertama pada halaman yang sama sudah mencantumkan 144. |
| 384 | 239 | `hujun` menjadi `hujan` dan `Bukankan` menjadi `Bukankah`. |
| 394 | 244 | `menyakini` menjadi `meyakini`. |
| 395 | 245 | Sitasi `Kitab: " Doa-Doa (80)` menjadi `Kitab: "Doa-Doa" (80)`. |
| 397 | 247 | Judul bab `Bara siapa` menjadi `Barang siapa`. |

Semua bentuk asal di atas muncul dalam hasil ekstraksi teks PDF. Koreksi ini tidak mengubah isi atau hukum hadis. Selisih OCR yang besar pada nomor 307, 354, dan 364 juga dicek ulang terhadap halaman cetaknya; teks aplikasi sudah sesuai. Pemeriksaan ini belum merupakan validasi kata demi kata atas seluruh 100 hadis.

Pembaca juga memisahkan teks panjang Kitab Mushala di batas kalimat dan menempatkan sitasi pada paragraf tersendiri. Jarak antarparagraf sebesar satu baris kosong. Pemisahan ini hanya mengubah tampilan, tidak menghapus kalimat dari data.

Verifikasi: seluruh 9 pemeriksaan proyek lulus. Pemeriksaan browser pada hadis 396 menghasilkan 11 paragraf dengan teks yang tetap sama setelah normalisasi spasi, jarak paragraf sama dengan tinggi satu baris, tanpa luapan horizontal pada lebar 390px. Pemeriksaan visual hadis 340 pada lebar 390px, 768px, dan 1440px menghasilkan 0 FAIL dan 0 WARN.
