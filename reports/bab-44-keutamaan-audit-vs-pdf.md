# Audit Bab 44 (`044.htm` — Kitab Keutamaan-Keutamaan) vs PDF

- **Cakupan**: Hadis **1468–1539** (72 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **923–967** (45 halaman dirender PNG dan diperiksa visual satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/044-pdf-translations.json` (72/72 hadis)
  - `data/verified/044-number-overrides.json` (5 perbaikan nomor kosong)
  - `data/verified/044-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-44-keutamaan-verification.csv`

## 1. Perbaikan Nomor Kosong HTML (`044-number-overrides.json`)

| Baris HTML | Nomor Lama | Nomor Benar | Penyebab di `044.htm` |
| --- | --- | --- | --- |
| `044.htm:48` | `null` | `1501` | Tanpa titik setelah `1501` (`1501 Anas bin Malik...`) |
| `044.htm:52` | `null` | `1503` | Spasi di dalam nomor (`15 03.`) |
| `044.htm:66` | `null` | `1512` | Tanpa titik setelah `1512` (`1512 Abu Juhaifah...`) |
| `044.htm:72` | `null` | `1515` | Tanpa titik setelah `1515` (`1515 A'isyah...`) |
| `044.htm:81` | `null` | `1520` | Huruf `I` menggantikan `1` (`I520.`) |

Tidak ditemukan pertukaran baris (*row swap*) pada `044.htm`, dan pemindaian serta pemeriksaan visual matan Arab tidak menemukan salah cetak huruf/kata yang memerlukan berkas `044-pdf-arabic-corrections.json`.

## 2. Catatan Audit Visual PDF (Halaman 923–967)

- **Ekstraksi ulang dari `raw.txt` terjangkar halaman**: 8 hadis yang terlewat atau terpotong oleh ekstraktor kandidat (`1482`, `1483`, `1488`, `1500`, `1501`, `1523`, `1528`, `1529`) disalin bersih langsung dari teks halaman PDF sesuai tampilan gambar, dan kebocoran OCR Arab/nomor halaman (`1469`, `1470`, `1480`, `1510`, `1513`, `1517`, `1520`–`1522`, `1530`–`1531`, `1533`, `1536`–`1539`) dibersihkan seluruhnya.
- **Pembersihan catatan kaki & kotak *Penjelasan***: seluruh 12 penanda catatan kaki (`1` pada H1475, `2` pada H1476, `3` + teks catatan kaki hlm. 932 pada H1480, `4` pada H1488, `5` + teks kaki hlm. 939 pada H1495, `6` pada H1500, `7` pada H1501, `8` + teks kaki hlm. 948 pada H1514, `9` + teks kaki hlm. 955 pada H1526, `10` & `11` pada H1531, `12` pada H1539) dibuang bersih.
- **Struktur paragraf & honorifik**: jeda paragraf (`\n\n`) dipulihkan sesuai cetakan asli (termasuk 6 paragraf pada H1469, 5 paragraf pada H1523 & H1531, 9 paragraf pada H1539); honorifik `ﷺ`, `a.s.` (Ibrahim, Isa, Luth, Yusuf, Musa), `'Azza wa Jalla` (H1524), serta diakritik `Al-Mâhiy`, `Al-'Âqib` (H1517), dan `Bani Mâ'is-Samâ'` (H1531) dipertahankan bersih.
- **Kekhasan cetak asli PDF yang dipertahankan apa adanya**:
  - **Salah ketik cetak PDF**: `isirahat` & `"Pererangan" (63)` (H1470), `tanyanku` (H1492), `kam` alih-alih `kami` (H1495), `"Peizinan" (41)` (H1504), `diannggap` (H1519), `terketuk` alih-alih `terkutuk` (H1527), `besabda` (H1528), `ditempat` & kurung tutup rangkap tiga `(20)))` (H1532), `mangajarkan` & varian `Khidlir` (H1539).
  - **Ketidakselarasan sitasi Indonesia vs takhrij Arab di cetak PDF**: H1469 (sitasi ganda Kitab 24 & 63 vs Arab Kitab 42 bab 54), H1470 (Kitab 63 vs Arab 64), H1482 (sitasi ringkas `(HR Bukhari dan Muslim)`), H1493 (sitasi Indonesia menyalin sitasi H1492 Kitab "Diyat" (87) bab 27, sementara takhrij Arab mencetak Kitab 78 Adab bab 39), H1494 (Kitab 74 vs Arab 39), H1504 (Kitab 41 vs Arab 79), H1505 (melewatkan kata `kami` di judul bab), H1507 (bab 23 vs Arab 43), H1515 (bab 23 vs Arab 19), H1525 (bab 35 vs Arab 25), H1527 (bab 48 vs Arab 44).
