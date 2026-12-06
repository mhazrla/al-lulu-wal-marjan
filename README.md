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

## Verifikasi Visual PDF Lanjutan (Bab 3 dst.)

Verifikasi visual halaman PDF penuh tanpa Dorar.net disimpan per kitab di `data/verified/` dan dimuat otomatis oleh `tools/build.mjs`:

- **Bab 3 (`003`, Kitab Bersuci, 34 hadis, 134–167, hlm. 129–141)**: [laporan Bab 3](reports/bab-03-bersuci-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-03-bersuci-verification.csv).
- **Bab 4 (`004`, Kitab Haidh, 45 hadis, 168–212, hlm. 143–160)**: [laporan Bab 4](reports/bab-04-haidh-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-04-haidh-verification.csv).
- **Bab 5 (`005`, Kitab As-Shalaah, 85 hadis, 213–297, hlm. 161–200)**: [laporan Bab 5](reports/bab-05-shalat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-05-shalat-verification.csv).
- **Bab 6 (`006`, Kitab Mushala — verifikasi ulang, 100 hadis, 298–397, hlm. 201–247)**: [laporan Bab 6](reports/bab-06-mushala-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-06-mushala-verification.csv).
- **Bab 7 (`007`, Kitab Shalat Orang Musafir dan Qashar — verifikasi ulang, 87 hadis, 398–484, hlm. 249–288)**: [laporan Bab 7](reports/bab-07-musafir-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-07-musafir-verification.csv).
- **Bab 8 (`008`, Kitab Al-Jum'ah — verifikasi ulang, 20 hadis, 485–504, hlm. 289–296)**: [laporan Bab 8](reports/bab-08-jumah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-08-jumah-verification.csv).
- **Bab 9 (`009`, Kitab Shalat Dua Hari Raya, 10 hadis, 505–514, hlm. 297–302)**: [laporan Bab 9](reports/bab-09-hari-raya-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-09-hari-raya-verification.csv).
- **Bab 10 (`010`, Kitab Shalat Istisqaa', 5 hadis, 515–519, hlm. 303–306)**: [laporan Bab 10](reports/bab-10-istisqa-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-10-istisqa-verification.csv).
- **Bab 11 (`011`, Kitab Salat Gerhana, 11 hadis, 520–530, hlm. 307–316)**: [laporan Bab 11](reports/bab-11-gerhana-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-11-gerhana-verification.csv).
- **Bab 12 (`012`, Kitab Janazah, 36 hadis, 531–566, hlm. 317–336)**: [laporan Bab 12](reports/bab-12-janazah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-12-janazah-verification.csv).
- **Bab 13 (`013`, Kitab Zakat, 85 hadis, 567–651, hlm. 337–396)**: [laporan Bab 13](reports/bab-13-zakat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-13-zakat-verification.csv).
- **Bab 14 (`014`, Kitab Puasa, 75 hadis, 652–726, hlm. 397–430)**: [laporan Bab 14](reports/bab-14-puasa-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-14-puasa-verification.csv).
- **Bab 15 (`015`, Kitab I'tikaf, 4 hadis, 727–730, hlm. 431–432)**: [laporan Bab 15](reports/bab-15-itikaf-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-15-itikaf-verification.csv).
- **Bab 16 (`016`, Kitab Haji, 153 hadis, 731–883, hlm. 433–518)**: [laporan Bab 16](reports/bab-16-haji-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-16-haji-verification.csv).
- **Bab 17 (`017`, Kitab Nikah, 32 hadis, 884–915, hlm. 519–538)**: [laporan Bab 17](reports/bab-17-nikah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-17-nikah-verification.csv).
- **Bab 18 (`018`, Kitab Susuan, 20 hadis, 916–935, hlm. 539–552)**: [laporan Bab 18](reports/bab-18-susuan-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-18-susuan-verification.csv).
- **Bab 19 (`019`, Kitab Talaq, 16 hadis, 936–951, hlm. 553–572)**: [laporan Bab 19](reports/bab-19-talaq-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-19-talaq-verification.csv).
- **Bab 20 (`020`, Kitab Li'an, 6 hadis, 952–957, hlm. 573–578)**: [laporan Bab 20](reports/bab-20-lian-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-20-lian-verification.csv).
- **Bab 21 (`021`, Kitab Memerdekakan Budak, 7 hadis, 958–964, hlm. 579–584)**: [laporan Bab 21](reports/bab-21-memerdekakan-budak-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-21-memerdekakan-budak-verification.csv).
- **Bab 22 (`022`, Kitab Jual Beli, 34 hadis, 965–998, hlm. 585–602)**: [laporan Bab 22](reports/bab-22-jual-beli-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-22-jual-beli-verification.csv).
- **Bab 23 (`023`, Kitab Al-Musaqaat, 42 hadis, 999–1040, hlm. 603–624)**: [laporan Bab 23](reports/bab-23-musaqaat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-23-musaqaat-verification.csv).
- **Bab 24 (`024`, Kitab Al-Faraid, 4 hadis, 1041–1044, hlm. 625–627)**: [laporan Bab 24](reports/bab-24-faraid-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-24-faraid-verification.csv).
- **Bab 25 (`025`, Kitab Al-Hibah, 7 hadis, 1045–1051, hlm. 629–632)**: [laporan Bab 25](reports/bab-25-hibah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-25-hibah-verification.csv).
- **Bab 26 (`026`, Kitab Wasiat, 9 hadis, 1052–1060, hlm. 633–640)**: [laporan Bab 26](reports/bab-26-wasiat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-26-wasiat-verification.csv).
- **Bab 27 (`027`, Kitab Nadzar, 5 hadis, 1061–1065, hlm. 641–644)**: [laporan Bab 27](reports/bab-27-nadzar-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-27-nadzar-verification.csv).
- **Bab 28 (`028`, Kitab Al-Aiman, 19 hadis, 1066–1084, hlm. 645–655)**: [laporan Bab 28](reports/bab-28-aiman-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-28-aiman-verification.csv).
- **Bab 29 (`029`, Kitab Al-Qasamah, 12 hadis, 1085–1096, hlm. 656–666)**: [laporan Bab 29](reports/bab-29-qasamah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-29-qasamah-verification.csv).
- **Bab 30 (`030`, Kitab Hudud, 16 hadis, 1097–1112, hlm. 667–677)**: [laporan Bab 30](reports/bab-30-hudud-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-30-hudud-verification.csv).
- **Bab 31 (`031`, Kitab Putusan Hukum, 10 hadis, 1113–1122, hlm. 678–685)**: [laporan Bab 31](reports/bab-31-putusan-hukum-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-31-putusan-hukum-verification.csv).
- **Bab 32 (`032`, Kitab Al-Luqathah, 6 hadis, 1123–1128, hlm. 686–692)**: [laporan Bab 32](reports/bab-32-luqathah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-32-luqathah-verification.csv).
- **Bab 33 (`033`, Kitab Jihad, 64 hadis, 1129–1192, hlm. 693–750)**: [laporan Bab 33](reports/bab-33-jihad-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-33-jihad-verification.csv).
- **Bab 34 (`034`, Kitab Imaroh, 61 hadis, 1193–1253, hlm. 751–785)**: [laporan Bab 34](reports/bab-34-imaroh-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-34-imaroh-verification.csv).
- **Bab 35 (`035`, Kitab Memburu dan Menyembelih, 26 hadis, 1254–1279, hlm. 787–800)**: [laporan Bab 35](reports/bab-35-berburu-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-35-berburu-verification.csv).
- **Bab 36 (`036`, Kitab Udhiyyah, 12 hadis, 1280–1291, hlm. 801–808)**: [laporan Bab 36](reports/bab-36-udhiyyah-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-36-udhiyyah-verification.csv).
- **Bab 37 (`037`, Kitab Minuman, 45 hadis, 1292–1336, hlm. 809–838)**: [laporan Bab 37](reports/bab-37-minuman-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-37-minuman-verification.csv).
- **Bab 38 (`038`, Kitab Pakaian dan Perhiasan, 43 hadis, 1337–1379, hlm. 839–859)**: [laporan Bab 38](reports/bab-38-pakaian-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-38-pakaian-verification.csv).
- **Bab 39 (`039`, Kitab Tuntunan Adab, 16 hadis, 1380–1395, hlm. 861–869)**: [laporan Bab 39](reports/bab-39-adab-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-39-adab-verification.csv).
- **Bab 40 (`040`, Kitab Salaam, 15 hadis, 1396–1410, hlm. 871–880)**: [laporan Bab 40](reports/bab-40-salaam-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-40-salaam-verification.csv).
- **Bab 40A (`040a`, Kitab Pengobatan, 38 hadis, 1411–1448, hlm. 880–902)**: [laporan Bab 40A](reports/bab-40a-pengobatan-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-40a-pengobatan-verification.csv).
- **Bab 41 (`041`, Kitab Kata-Kata Sopan, 5 hadis, 1449–1453, hlm. 903–905)**: [laporan Bab 41](reports/bab-41-kata-kata-sopan-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-41-kata-kata-sopan-verification.csv).
- **Bab 42 (`042`, Kitab Syi'ir Sajak, 2 hadis, 1454–1455, hlm. 907–908)**: [laporan Bab 42](reports/bab-42-syiir-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-42-syiir-verification.csv).
- **Bab 43 (`043`, Kitab Mimpi, 12 hadis, 1456–1467, hlm. 909–922)**: [laporan Bab 43](reports/bab-43-mimpi-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-43-mimpi-verification.csv).
- **Bab 44 (`044`, Kitab Keutamaan-Keutamaan, 72 hadis, 1468–1539, hlm. 923–967)**: [laporan Bab 44](reports/bab-44-keutamaan-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-44-keutamaan-verification.csv).
- **Bab 45 (`045`, Kitab Keutamaan Sahabat, 112 hadis, 1540–1651, hlm. 969–1054)**: [laporan Bab 45](reports/bab-45-keutamaan-sahabat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-45-keutamaan-sahabat-verification.csv).
- **Bab 46 (`046`, Kitab Adab / Silaturrahmi, 43 hadis, 1652–1694, hlm. 1055–1086)**: [laporan Bab 46](reports/bab-46-silaturrahmi-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-46-silaturrahmi-verification.csv).
- **Bab 47 (`047`, Kitab Qadar, 10 hadis, 1695–1704, hlm. 1087–1096)**: [laporan Bab 47](reports/bab-47-qadar-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-47-qadar-verification.csv).
- **Bab 48 (`048`, Kitab Ilmu, 8 hadis, 1705–1712, hlm. 1097–1102)**: [laporan Bab 48](reports/bab-48-ilmu-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-48-ilmu-verification.csv).
- **Bab 49 (`049`, Kitab Dzikir, Do'a, Tobat dan Istighfar, 33 hadis, 1713–1745, hlm. 1103–1128)**: [laporan Bab 49](reports/bab-49-dzikir-doa-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-49-dzikir-doa-verification.csv).
- **Bab 50 (`050`, Kitab Tobat, 19 hadis, 1746–1764, hlm. 1129–1172)**: [laporan Bab 50](reports/bab-50-tobat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-50-tobat-verification.csv).
- **Bab 51 (`051`, Kitab Sifat Orang Munafiq, 32 hadis, 1765–1796, hlm. 1173–1197)**: [laporan Bab 51](reports/bab-51-munafiq-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-51-munafiq-verification.csv).
- **Bab 52 (`052`, Kitab Penduduk Surga, 32 hadis, 1797–1828, hlm. 1199–1218)**: [laporan Bab 52](reports/bab-52-surga-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-52-surga-verification.csv).
- **Bab 53 (`053`, Kitab Tanda-Tanda Hari Kiamat, 36 hadis, 1829–1864, hlm. 1219–1239)**: [laporan Bab 53](reports/bab-53-kiamat-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-53-kiamat-verification.csv).
- **Bab 54 (`054`, Kitab Zuhud, 28 hadis, 1865–1892, hlm. 1240–1260)**: [laporan Bab 54](reports/bab-54-zuhud-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-54-zuhud-verification.csv).
- **Bab 55 (`055`, Kitab Tafsir, 14 hadis, 1893–1906, hlm. 1261–1269)**: [laporan Bab 55](reports/bab-55-tafsir-audit-vs-pdf.md) dan [daftar per hadis](reports/bab-55-tafsir-verification.csv).

Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memeriksa integritas sidik SHA-256 PDF, terjemahan, teks Arab, dan CSV audit pada seluruh 54 kitab di `data/verified/` (Bab 3 `003` hingga Bab 56 `055`, hadis 134–1906). Seluruh 1.906 hadis pada 56 kitab kini bersumber dari `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`.
