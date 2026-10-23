# Perbandingan 100 hadis Kitabul Mushala dengan PDF

Tindak lanjut 23 Oktober 2026: [dua errata cetakan dan pemformatan paragraf](mushala-followup-2026-10-23.md). Tabel di bawah adalah catatan audit awal pada 9 Oktober 2026.

Rujukan tunggal: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` di folder induk proyek, halaman cetak 201–247. Data aplikasi yang diperiksa: `data/content.js` (hadis 298–397). Pemeriksaan dilakukan pada 9 Oktober 2026.

## Hasil

Audit awal menemukan bahwa teks aplikasi belum sama kata demi kata dengan tampilan PDF. Semua 100 nomor hadis dibandingkan dengan OCR dari halaman yang dirender. Dari selisih OCR dan pemeriksaan ulang gambar halaman, **38 nomor** memiliki perbedaan teks Indonesia yang dikonfirmasi pada PDF. Koreksi pada 38 nomor itu sudah diterapkan pada data aplikasi dan diverifikasi setelah build. Rincian untuk **setiap nomor**, termasuk status perbaikannya, ada di [mushala-perbandingan-100-hadis.csv](mushala-perbandingan-100-hadis.csv).

Contoh perbedaan yang berpengaruh pada isi atau atribusi:

| Hadis | Halaman PDF | Cetakan PDF | Teks aplikasi sebelum perbaikan |
| --- | ---: | --- | --- |
| 299 | 201 | “Jabir bin Abdullah” | “Jabir bin Abdillah” |
| 304 | 204 | “shalat Shubuh di Quba'” | “shalat Subuh di Quba” |
| 313 | 208 | “tugas **dari** beliau” | “tugas **dan** beliau” |
| 333 | 215 | “Jabir bin Abdullah **meyakini**” | “Jabir bin Abdullah **meriwayatkan**” |
| 334 | 215 | Memuat “selama seseorang ingat berapa (rakaat) ia shalat” | Frasa itu dihilangkan dan kalimat digabung |
| 337 | 217 | “kemudian beliau **meletakkan (kepalanya) sebagaimana beliau sujud**” | “kemudian beliau **sujud sebagaimana sujudnya**” |
| 340 | 218 | Terjemahan mencetak “Atha' bin **Basar**”; baris Arabnya mencetak `عطاء بن يسار` | Terjemahan: “Atha' bin **Yasar**” |
| 345 | 220 | “dari siksa kubur **dan** aku berlindung” | Kata “dan” hilang |
| 348 | 222 | “**subhanallah, alhamdulillah, dan Allahu Akbar**” | “**subhanalldh, altamdulilldh, dan AllahuAkbar**” |
| 352 | 223 | “lalu keluarlah Rasulullah” | “lalukeluarlah Rasulullah” |
| 365 | 229 | “... shalat Al-Wustha **hingga matahari terbenam**” | Batas waktu tersebut hilang |
| 375 | 234 | “Tibalah **(kesempatan)** aku dan shahabat-sahabatku **bersama dengan** Nabi” | Kata dalam kurung dan “dengan” hilang |
| 376 | 235 | Memuat keterangan “Ibnu Juraij (perawi dari Atha', perawi dari Ibnu Abbas)” | Keterangan dalam kurung dihilangkan |
| 379 | 236 | “(Perawi dari Abu Barzah mengatakan: Aku lupa ... )” | Atribusi perawi dihilangkan |
| 384 | 239 | Memuat “Mahmud berkata”, “pimpin shalat”, dan sejumlah frasa lain | Beberapa kalimat diringkas atau diganti |
| 391 | 243 | “yang **mengimami shalat kalian** adalah yang paling tua” | “yang paling tua ... **menjadi imam**” |
| 396 | 246–247 | Memuat banyak frasa yang lebih panjang, termasuk “dari tenda” dan “penutup kantong air tersebut” | Banyak frasa diringkas atau dihilangkan |

Perbedaan lain mencakup perubahan ejaan, partikel, dan redaksi. Contohnya nomor 303 mencetak “dirubah” pada PDF tetapi sebelumnya “diubah” pada aplikasi; nomor 335 mencetak “Tapi” tetapi sebelumnya aplikasi memakai “Tetapi”. Pemeriksaan ulang nomor 340 menemukan keterangan “(tentang sujud tilawah)” yang masih terlewat pada koreksi pertama. Seluruh 38 nomor dan cuplikan selisih awalnya dicatat dalam CSV.

## Teks Arab

Pada nomor 299, PDF mencetak `رضي الله عنه` setelah nama Jabir, sedangkan teks Arab aplikasi sebelumnya langsung berlanjut ke `قال`. Pemeriksaan gambar dan OCR Arab menemukan pola honorifik serupa pada **60 nomor** yang tidak memilikinya di teks Arab aplikasi. Honorifik itu sudah ditambahkan ke data aplikasi dan diverifikasi setelah build. Pada nomor 310 dan 316, honorifik ditempatkan setelah nama perawi yang disebut kedua, sesuai posisi pada PDF. Nomor 368 juga dikoreksi dari `جرير` menjadi `جرير بن عبد الله` sesuai gambar halaman 230. Angka 60 adalah temuan yang sudah diterapkan, bukan bukti bahwa seluruh lafal Arab lain sudah identik.

## Cara membaca CSV dan batas verifikasi

- Kolom `perbedaan_terkonfirmasi_visual` berisi perbedaan yang diperiksa pada gambar PDF. Status “Perbandingan OCR; belum dinyatakan identik” berarti tidak ada selisih yang **dikonfirmasi** pada nomor itu, bukan jaminan sama persis.
- Kolom `selisih_ocr_belum_divalidasi` menyimpan selisih kata hasil OCR sebagai petunjuk pemeriksaan. OCR kadang salah membaca huruf, menggabungkan kata, atau memasukkan nomor halaman dan catatan kaki; kolom ini **bukan** daftar kesalahan aplikasi yang sudah pasti.
- Skor kemiripan membandingkan **isi terjemahan**, dengan huruf kecil dan tanpa tanda baca atau honorifik. Skor 1,0 pun tidak membuktikan kecocokan tanda baca, sumber kutipan, atau lafal Arab.
- Kolom `halaman_awal_pdf` menunjuk halaman tempat tajuk hadis dimulai; terjemahan dan selisihnya kadang berlanjut ke halaman berikutnya. Contohnya nomor 348 dimulai pada halaman 221, sedangkan selisih lafal zikir terlihat di halaman 222.
- Nomor 375 dimulai pada halaman 233 dan terjemahannya berlanjut ke halaman 234. Salah satu mesin OCR gagal membaca tajuknya; keberadaannya dicek pada gambar PDF dan mesin OCR kedua.

Karena PDF berupa hasil pindai dan OCR Arab belum cukup akurat, audit ini belum memberi sertifikasi bahwa sisa nomor, seluruh kutipan Bukhari, atau setiap kata Arab sudah identik. Kesimpulan yang terverifikasi adalah **100 hadis ada; koreksi terjemahan pada 38 nomor dan koreksi Arab pada 60 nomor sudah masuk ke aplikasi**. Masih ada bagian yang perlu pembacaan visual kata demi kata sebelum seluruh bab dapat dinyatakan identik.
