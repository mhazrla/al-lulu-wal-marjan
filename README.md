# Al-Lu'lu' wal Marjan - Presentasi

Aplikasi presentasi offline hasil refactor HTML dari CHM. Folder sumber `01` dan berkas CHM tidak diubah.

## Membuka presentasi

1. Buka `index.html` dengan Microsoft Edge atau Google Chrome.
2. Pilih kitab.
3. Gunakan `←`/`→` atau `Page Up`/`Page Down` untuk berpindah layar.
4. Tekan `F` untuk layar penuh dan `Esc` untuk kembali ke daftar kitab.

Teks bacaan memakai ukuran besar dan tebal untuk proyeksi. Hadis panjang dapat digulir ke bawah dengan roda mouse atau touchpad. Warna dan ukuran teks dapat diubah melalui tombol pengaturan. Pilihan disimpan di browser yang digunakan.

## Hosting di Cloudflare Pages

Hubungkan repositori GitHub ke Cloudflare Pages dengan pengaturan berikut:

- Framework preset: `None`
- Production branch: `main`
- Build command: `npm run build:cloudflare`
- Build output directory: `dist`

Build Pages menyalin hanya berkas yang dipakai aplikasi. Jangan gunakan `wrangler deploy` untuk mengunggah root repositori sebagai aset Worker.

## Membangun ulang data

Panduan koreksi terjemahan manual tersedia di [docs/memperbarui-terjemahan.md](docs/memperbarui-terjemahan.md).

Jalankan dari folder ini:

```powershell
node tools/import-pdf-translations.mjs
node tools/build.mjs
node --test
```

Importer PDF hanya memakai pasangan berkeyakinan tinggi. Entri ambigu tetap memakai terjemahan HTML dan dicatat untuk pemeriksaan.

Hasil audit tersedia di:

- `reports/laporan-koreksi.csv`: perubahan ejaan/typo yang diterapkan.
- `reports/perlu-ditinjau.csv`: bagian ambigu yang tidak diubah otomatis.
- `reports/perlu-ditinjau-alignment.csv`: pasangan Arab–Indonesia dengan kepercayaan penyelarasan rendah.
- `reports/build-report.json`: jumlah entri dan baris sumber yang dikecualikan.
- `reports/pdf-translation-import.csv`: hasil pencocokan PDF dan alasan entri yang perlu diperiksa.
