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
