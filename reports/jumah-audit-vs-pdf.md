# Audit Kitab Al-Jum'ah terhadap PDF dan Dorar

Tanggal pemeriksaan: 13 November 2026. Lingkup kitab `008`, tepat setelah Kitab Shalat Orang Musafir dan Qashar: 20 hadis bernomor 485–504. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 289–296, SHA-256 `ED754131B9EE6CA7FD60DCDE913F8C7C38748A9FC1FA50FBE200EA00083CEBBF`.

## Hasil

Seluruh 20 terjemahan dibaca pada gambar halaman PDF dan disalin ke aplikasi dengan tanda baca, honorifik, dan jarak paragraf yang dibersihkan. Seluruh 20 nomor memiliki pembanding Bukhari/Muslim pada Dorar. Ini adalah pemeriksaan terjemahan terhadap sumber PDF dan telaah makna terhadap riwayat pembanding; **belum menyatakan setiap huruf dan harakat Arab identik**.

Rincian per nomor: [CSV pemeriksaan](jumah-verification.csv) dan [laporan Dorar 485–504](jumah-dorar-485-504.md). Kolom temuan pada dua berkas itu menerangkan keadaan aplikasi **sebelum** penyelarasan PDF.

## Perubahan aplikasi

- Sembilan terjemahan yang masih berasal dari HTML (489, 492, 495, 497, 498, 500–503) diganti dengan penyalinan PDF. Kini seluruh 20 hadis kitab ini berlabel sumber PDF dan memiliki sitasi terjemahan.
- Artefak OCR pada terjemahan PDF yang sudah ada dibersihkan, antara lain `hart Dumat`, `Pumat`, `Jum'af`, `5©`, `2©`, `miyak`, dan `mdm`.
- Pada 489, teks PDF memuat bentuk pasif “Maka dikatakan kepada mereka”, sejalan dengan matan `فَقِيلَ لَهُمْ`; atribusi langsung kepada Nabi dari HTML dihapus. Tambahan HTML setelah hadis 489 dan kelanjutan ayat di luar matan hadis 500 juga dihapus dari kutipan hadis.
- Perawi 499 dipulihkan menjadi **Ibnu Umar** sesuai PDF dan `ابْنِ عُمَرَ`, bukan “Umar” akibat OCR. Hadis 493 memiliki pemisah paragraf antara urutan kedatangan dan kedatangan imam.
- Teks Arab kitab ini tidak diubah pada tahap ini. Pemeriksaan Dorar menemukan masalah makna yang sudah tercetak di terjemahan PDF; kebijakan pengguna adalah mengikuti PDF dalam aplikasi dan mencatatnya di laporan.

## Ketidaksesuaian yang tercetak pada PDF

| Hadis | Halaman | Temuan yang masih tampil sesuai PDF |
| ---: | ---: | --- |
| 487 | 290 | Sitasi Indonesia mencetak Kitab “Azan” **(5)**, sedangkan sitasi Arab mencetak **10**. Matan mandi untuk yang sudah balig sesuai [Bukhari 879 di Dorar](https://dorar.net/h/q4NDqzT7/osoul). |
| 488 | 290 | “Desa-desa” untuk `العوالي` dan “melewati padang pasir” untuk datang dalam debu lebih spesifik daripada matan; pembanding [Bukhari 902](https://dorar.net/h/nQpVfj6n/osoul). |
| 491 | 291–292 | PDF mengubah pertanyaan Thawus tentang **memakai wewangian atau minyak bila tersedia pada keluarganya** menjadi “Apakah beliau memakai wewangian ketika berada bersama keluarga beliau?”, sehingga pelaku, minyak, dan syarat ketersediaan bergeser. [Bukhari 885 / Muslim 848 di Dorar](https://dorar.net/h/MftYvnN0?osoul=1). |
| 494 | 293 | PDF menyisipkan “(tidak mendapat pahala)” setelah “sia-sia”. Itu penjelasan di dalam terjemahan, bukan lafaz `فَقَدْ لَغَوْتَ` pada [Bukhari 934](https://dorar.net/hadith/sharh/8063). |
| 498 | 294–295 | Sitasi Indonesia menulis Kitab “Peperangan” **(6)**; sitasi Arab mencantumkan `64 كتاب المغازي`. Pembanding [Bukhari 4168](https://dorar.net/h/fuzbUinv?osoul=1). |
| 500 | 295 | Frasa PDF “sedang berdiri menyampaikan berkhutbah” canggung; matan hanya mengatakan `وَتَرَكُوكَ قَائِمًا`. Tidak diubah diam-diam. [Bukhari 936](https://dorar.net/h/e6Z6MVVD). |
| 504 | 296 | **Kesalahan makna penting:** PDF menulis Nabi membaca dua surah “dalam shalat Jumat”, sedangkan Arab `فِي صَلَاةِ الْفَجْرِ` menyebut **shalat Subuh pada hari Jumat**. Judul sitasi PDF juga menyebut Subuh. [Bukhari 891 / Muslim 880 di Dorar](https://dorar.net/h/5w3HY1AF). |

Tabel ini adalah temuan yang dapat ditunjukkan dengan sumber, bukan jaminan tidak ada kekeliruan lain. Khusus 491 dan 504, pembaca perlu mengetahui bahwa mengikuti PDF secara harfiah mempertahankan terjemahan yang keliru secara makna.

## Bukti, pemeriksaan ulang, dan batas

Gambar halaman PDF 289–296 diperiksa untuk batas 20 hadis, teks terjemahan, dan sitasi. Lapisan OCR PDF dipakai sebagai bahan awal, bukan bukti kebenaran karena terutama merusak huruf Arab dan sebagian teks Indonesia. `data/jumah-pdf-translations.json` memuat hasil penyalinan. `data/jumah-audit-sources.json` mengikat URL Dorar dan halaman PDF ke SHA-256 PDF serta tiap terjemahan. Jalankan `node tools/audit-jumah.mjs` untuk membuat ulang CSV; perubahan PDF/terjemahan mengubah status menjadi “perlu pemeriksaan ulang”.

Perbedaan varian riwayat tidak disatukan tanpa bukti. Audit Dorar memeriksa matan dan makna pokok, tetapi belum membandingkan setiap titik, huruf, dan harakat Arab aplikasi dengan gambar PDF serta semua varian Dorar. Keberhasilan build atau tes tidak membuktikan seluruh makna terjemahan sumber benar.

## Validasi teknis

`npm run build:data`, `npm run build`, dan `npm test` berhasil (11/11). Tes regresi mencakup urutan 485–504, sumber PDF untuk semua entri, atribusi 489, perawi 499, batas hadis 500, dan paragraf 493. Sidik JSON memastikan kitab di luar `008` tidak berubah pada konten aplikasi. `git diff --check` bersih.
