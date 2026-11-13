# Al-Lu'lu' wal Marjan - Presentasi

Aplikasi presentasi offline hasil refactor HTML dari CHM. Folder sumber `01` dan berkas CHM tidak diubah.

## Membuka presentasi

1. Buka `index.html` dengan Microsoft Edge atau Google Chrome.
2. Pilih kitab.
3. Gunakan `←`/`→` atau `Page Up`/`Page Down` untuk berpindah layar.
4. Tekan `F` untuk layar penuh dan `Esc` untuk kembali ke daftar kitab.

Teks bacaan memakai ukuran besar dan tebal untuk proyeksi. Hadis panjang dapat digulir ke bawah dengan roda mouse atau touchpad. Warna dan ukuran teks dapat diubah melalui tombol pengaturan. Pilihan disimpan di browser yang digunakan.

## Hosting di Cloudflare

Perintah `npm run build` membuat situs statis di folder `dist` dari berkas aplikasi dan data yang sudah ada di repositori. Folder sumber `../01` hanya diperlukan saat membangun ulang data secara lokal.

Untuk Cloudflare Pages, gunakan framework preset `None`, production branch `main`, build command `npm run build`, dan build output directory `dist`.

Untuk Cloudflare Workers Builds, gunakan build command `npm run build` dan deploy command `npx wrangler deploy`. Berkas `wrangler.jsonc` mengarahkan aset Worker ke `dist`, sehingga `node_modules` dan berkas sumber lain tidak ikut diunggah. Jika deploy command saat ini memakai `--assets .`, ganti dengan `npx wrangler deploy`.

## Membangun ulang data

Panduan koreksi terjemahan manual tersedia di [docs/memperbarui-terjemahan.md](docs/memperbarui-terjemahan.md).

Jalankan dari folder ini:

```powershell
node tools/import-pdf-translations.mjs
npm run build:data
node --test
```

Importer PDF hanya memakai pasangan berkeyakinan tinggi. Entri ambigu tetap memakai terjemahan HTML dan dicatat untuk pemeriksaan.

Hasil audit tersedia di:

- `reports/laporan-koreksi.csv`: perubahan ejaan/typo yang diterapkan.
- `reports/perlu-ditinjau.csv`: bagian ambigu yang tidak diubah otomatis.
- `reports/perlu-ditinjau-alignment.csv`: pasangan Arab–Indonesia dengan kepercayaan penyelarasan rendah.
- `reports/build-report.json`: jumlah entri dan baris sumber yang dikecualikan.
- `reports/pdf-translation-import.csv`: hasil pencocokan PDF dan alasan entri yang perlu diperiksa.

## Verifikasi Kitab Iman

Audit hadis nomor 5–133 terhadap PDF rujukan dicatat di [laporan Kitab Iman](reports/kitab-iman-audit-vs-pdf.md) dan [daftar per hadis](reports/kitab-iman-verification.csv). Status "perlu pemeriksaan visual" berarti kesamaan teks Arab, harakat, dan terjemahan belum terbukti. Skor OCR hanya menentukan prioritas pemeriksaan.

Perbandingan dengan berkas konsolidasi pengguna dan pemeriksaan tautan Dorar terpilih dicatat di [laporan konsolidasi](reports/kitab-iman-review-konsolidasi.md). Jalankan `python tools/compare-iman-consolidation.py` untuk memperbarui [daftar perbandingan](reports/kitab-iman-vs-konsolidasi.csv) setelah data aplikasi berubah.

Untuk memperbarui daftar audit, pasang dependensi dari `tools/requirements-audit.txt` lalu jalankan `python tools/audit-iman-pdf.py`. Perintah `python tools/audit-iman-pdf.py --check` akan gagal sampai semua 129 hadis diperiksa secara visual, disertai nama pemeriksa dan catatan bukti visual. Status audit terikat pada SHA-256 teks aplikasi dan PDF; jika teks berubah, status hadis terkait akan kembali menjadi perlu diperiksa.

## Verifikasi Kitab Musafir dan Qashar

Pemeriksaan 87 hadis nomor 398–484 terhadap gambar PDF dan riwayat di Dorar tersedia pada [laporan Musafir](reports/musafir-audit-vs-pdf.md) dan [daftar per hadis](reports/musafir-verification.csv). Kesalahan sumber PDF tetap dicatat sesuai keputusan redaksi; label PDF tidak berarti semua makna terjemahannya benar atau semua harakat telah disahkan identik. Jalankan `node tools/audit-musafir.mjs` untuk memperbarui CSV setelah build. Sidik teks audit mendeteksi perubahan terjemahan/PDF yang memerlukan pemeriksaan ulang.

## Verifikasi Kitab Al-Jum'ah

Pemeriksaan 20 hadis nomor 485–504 terhadap gambar PDF dan riwayat Dorar tersedia pada [laporan Al-Jum'ah](reports/jumah-audit-vs-pdf.md), [rincian Dorar](reports/jumah-dorar-485-504.md), dan [daftar per hadis](reports/jumah-verification.csv). Aplikasi mengikuti redaksi PDF; kesalahan makna sumber, terutama hadis 491 dan 504, dicatat dalam laporan. Jalankan `node tools/audit-jumah.mjs` setelah build untuk melihat apakah sidik PDF atau terjemahan berubah. Pemeriksaan penuh setiap huruf dan harakat Arab belum selesai.
