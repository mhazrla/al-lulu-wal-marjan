# Audit Kitab Shalat Orang Musafir dan Qashar

Tanggal pemeriksaan: 13 November 2026. Lingkup kitab `007`, tepat setelah Kitab Mushala: 87 hadis bernomor 398–484. PDF sumber berada di `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 249–288, SHA-256 `ED754131B9EE6CA7FD60DCDE913F8C7C38748A9FC1FA50FBE200EA00083CEBBF`.

## Hasil

Seluruh 87 terjemahan diperiksa terhadap gambar halaman PDF dan disalin bersih dengan paragraf terpisah. Seluruh nomor ditelusuri ke pembanding Bukhari/Muslim di Dorar, termasuk redaksi pendek hadis 475 pada Bukhari 582. Penelusuran sumber tidak sama dengan pengesahan identik huruf dan harakat.

**Kitab ini belum dapat dinyatakan benar seluruh maknanya:** beberapa kesalahan terjemahan sudah tercetak pada PDF. Sesuai keputusan pengguna terdahulu, aplikasi mengikuti redaksi PDF, sementara kekeliruan sumber dicatat. Perubahan ini tidak mengesahkan semua teks Arab dan harakat identik dengan PDF atau Dorar.

Rincian per nomor tersedia di [CSV pemeriksaan](musafir-verification.csv), [Dorar 398–426](musafir-dorar-398-426.md), [Dorar 427–455](musafir-dorar-427-455.md), dan [Dorar 456–484](musafir-dorar-456-484.md). Laporan Dorar menjelaskan kondisi aplikasi **sebelum** penyelarasan; kolom CSV yang memuat temuan awal juga diberi nama demikian.

## Perubahan aplikasi

- Nomor hadis 423 yang semula kosong dipulihkan berdasarkan baris sumber 39 dan PDF halaman 257. Nomor 448 yang semula 48 dipulihkan berdasarkan baris 74 dan halaman 269. Keduanya kini dapat ditemukan melalui pencarian nomor hadis yang benar.
- 49 terjemahan yang sebelumnya masih berasal dari HTML diganti dengan penyalinan dari PDF; seluruh 87 hadis sekarang berlabel sumber PDF, dengan sitasi rinci dan pemisah paragraf.
- Narasi hadis 457 yang tersisip di awal terjemahan 458 dibuang. Hadis 458 kini langsung dimulai dari perawi Al-Bara' bin Azib, sesuai batas hadis pada halaman 274.
- Tambahan HTML yang tidak terdapat dalam terjemahan PDF, seperti “Yakni turun perintahnya” (434), “belajar padamu” (462), dan daftar pasangan surah setelah hadis 470, dipisahkan dengan tidak memasukkannya ke matan terjemahan PDF.
- Rincian yang hilang pada terjemahan HTML dipulihkan, antara lain pertanyaan Al-Fatihah (421), riwayat dua telinga/satu telinga (442), gerak menepuk paha (443), dan Nabi keluar ketika para sahabat shalat (479).
- Tiga koreksi Arab didukung gambar PDF: `السَّحَرُ` dipulihkan pada 430 (hlm. 260), `حُجْزَةً` menjadi `حُجْرَةً` pada 447 (hlm. 269), dan `نَافَتِهِ` menjadi `نَاقَتِهِ` pada 457 (hlm. 274).
- Artefak OCR, kata menempel, dan kutip rusak dibersihkan mengikuti gambar. Teks sumber HTML dan PDF asli tidak diubah.

## Masalah sumber PDF yang dipertahankan dan dicatat

| Hadis | Halaman | Masalah sumber atau ketidaksesuaian yang masih perlu diketahui |
| ---: | ---: | --- |
| 407 | 252 | Terjemahan mencantumkan Abdullah bin Amir bin Rabi'ah, sedangkan matan Arab menamai Amir bin Rabi'ah. Judul bab Indonesia juga tidak menyampaikan kata `غير` pada sitasi Arab. |
| 415 | 255 | “Aku kelelahan” pada PDF mengalihkan subjek dari unta yang kelelahan. [Bukhari 2097 di Dorar](https://dorar.net/h/3hvxhevQ/osoul). |
| 416 | 255–256 | PDF menulis bahwa Aisyah ikut setiap kali Nabi shalat Dhuha. Arab menyatakan Aisyah tidak melihat beliau mengerjakannya dan ia sendiri mengerjakannya; negasi tidak tersampaikan. Pembanding Bukhari 1128 ada pada laporan Dorar 398–426. |
| 425–426 | 258–259 | Nomor kitab/bab pada sitasi Indonesia PDF berbeda dari sitasi Arab: 425 memakai kitab 81, sedangkan Arab 18; 426 memakai bab 20, sedangkan Arab 16. |
| 431 | 260 | “Setiap malam” menghilangkan pembicaraan tentang berbagai waktu pelaksanaan witir dalam malam. [Bukhari 996 dan varian Muslim di Dorar](https://dorar.net/h/EKs7XkmA/osoul). |
| 435 | 262 | Sitasi Indonesia PDF mencantumkan Kitab Iman (27), tertukar dengan nomor bab; nomor kitabnya 2. |
| 437 | 263 | PDF menghilangkan tidur kembali setelah membasuh wajah/tangan dan menerjemahkan `فتمطيت` sebagai berjinjit. Pada doa, terjemahan menyebut belakangku, sementara Arab PDF tidak memuat `وخلفي نورا`. Pembanding Bukhari 6316 di [Dorar](https://dorar.net/h/rx1ZoFX3/osoul) memuat rincian tambahan; matan aplikasi tidak diganti diam-diam dengan seluruh varian tersebut. |
| 438 | 264 | PDF menerjemahkan tindakan pada telinga sebagai menggeser ke kanan; `يفتلها` pada matan menyebut memutar/memilinnya. |
| 440 | 265–266 | Ungkapan `وإليك أنبت` diterjemahkan menyandarkan diri, sedangkan catatan PDF sendiri menerangkan kembali kepada Allah. |
| 455 | 273 | `أذن` diterjemahkan mengizinkan. [Syarah Dorar](https://dorar.net/hadith/sharh/10159) menjelaskan maknanya mendengarkan; catatan PDF juga memberi arti mendengarkan. |
| 458 | 274–275 | PDF menulis “Ia selamat” untuk `فسلم`, sedangkan [syarah Bukhari 3614 di Dorar](https://dorar.net/hadith/sharh/150681) menjelaskan berdoa meminta keselamatan. Kontaminasi hadis 457 sudah diperbaiki, kesalahan sumber ini tetap dicatat. |
| 459 | 275–276 | PDF membalik subjek awan/payung yang menjauh menjadi “aku keluar”, tidak menyampaikan dialog “tahukah engkau” dan jawaban “tidak”, serta menyebut menarik kuda alih-alih anak. [Bukhari 5018 di Dorar](https://dorar.net/hadith/sharh/151231). |
| 466 | 278–279 | Sitasi Indonesia PDF menulis Kitab Tauhid (9), sedangkan sitasi Arab memakai 97. |
| 468 | 279–280 | `أرسله` diterjemahkan “Bawalah ia kemari”, padahal perintahnya melepaskan Hisyam. [Bukhari 2419 di Dorar](https://dorar.net/h/GsUGWHDV?osoul=1). |
| 472 | 281–282 | `أحفظ` diterjemahkan paling baik bacaannya, bukan paling hafal. Perbedaan qiraah pada riwayat tetap dipertahankan sebagai isi riwayat historis. |
| 477 | 283–284 | PDF mencetak Al-Mismar, berbeda dari Al-Miswar pada matan. Perintah `فاستأخري عنه` diterjemahkan tunggulah; maknanya mundurlah/menjauhlah. [Bukhari 1233 di Dorar](https://dorar.net/h/9DGMiwza?osoul=1). |
| 482 | 286 | Keterangan kelompok pertama/kedua dalam terjemahan PDF tertukar pada bagian pergantian tempat. Matan pembanding dan varian tidak boleh disatukan tanpa penjelasan. |

Tabel ini berisi masalah yang ditemukan, bukan daftar tertutup yang menjamin tidak ada kesalahan lain. Catatan lebih rinci, termasuk nuansa istilah dan perbedaan sitasi, ada pada tiga laporan Dorar.

## Bukti dan batas pemeriksaan

Gambar halaman 249–259 diperiksa untuk 398–426, halaman 259–273 untuk 427–455, dan halaman 273–288 untuk 456–484. Lapisan OCR hanya dipakai sebagai bahan awal penyalinan. Honorifik, tanda kutip, dan spasi dipulihkan/dinormalisasi; karena itu status pemeriksaan bukan klaim identik semua karakter dengan cetakan.

`data/musafir-pdf-translations.json` menyimpan hasil penyalinan, `data/musafir-pdf-arabic-corrections.json` menyimpan tiga koreksi Arab, dan `data/musafir-audit-sources.json` mengikat bukti per hadis ke SHA-256 terjemahan dan PDF. Jalankan `node tools/audit-musafir.mjs` untuk memperbarui CSV. Bila terjemahan atau PDF berubah, status baris berubah menjadi perlu pemeriksaan ulang, bukan tetap dianggap lolos.

Pemeriksaan penuh semua harakat Arab belum selesai. Dorar dipakai untuk memeriksa matan dan makna, bukan untuk memaksakan satu varian pada semua riwayat. Seluruh kitab setelah Musafir belum tercakup dalam laporan ini.

## Validasi perubahan

`npm run build:data` dan `npm run build` berhasil. `npm test` lulus 10/10, termasuk regresi nomor 423/448, batas narasi 458, penghapusan tambahan belajar pada 462, dan tiga koreksi Arab. Pemeriksaan sidik JSON memastikan seluruh kitab selain `007` tidak berubah. Pemeriksaan keluaran menemukan 87 nomor berurutan, 87 sumber PDF, dan tidak ada pola artefak OCR yang diperiksa. `git diff --check` bersih. Kelulusan tes teknis ini tidak digunakan sebagai bukti bahwa seluruh terjemahan sumber sudah tepat secara makna.
