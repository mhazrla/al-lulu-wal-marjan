# Audit Bab 45 (`045.htm` — Kitab Keutamaan Sahabat) vs PDF

- **Cakupan**: Hadis **1540–1651** (112 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **969–1054** (86 halaman dirender PNG dan diperiksa visual satu per satu).
- **Artefak terverifikasi**:
  - `data/verified/045-pdf-translations.json` (112/112 hadis)
  - `data/verified/045-number-overrides.json` (7 perbaikan nomor kosong/keliru)
  - `data/verified/045-pdf-arabic-corrections.json` (2 koreksi Arab sesuai cetak PDF)
  - `data/verified/045-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-45-keutamaan-sahabat-verification.csv`

## 1. Perbaikan Nomor HTML (`045-number-overrides.json`)

| Baris HTML | Nomor Lama | Nomor Benar | Penyebab di `045.htm` |
| --- | --- | --- | --- |
| `045.htm:37` | `null` | `1568` | Tanpa titik setelah `1568` |
| `045.htm:59` | `null` | `1586` | Tanpa titik setelah `1586` |
| `045.htm:70` | `null` | `1594` | Tanpa titik setelah `1594` |
| `045.htm:88` | `null` | `1606` | Huruf `I` menggantikan `1` (`I606.`) |
| `045.htm:126` | `null` | `1631` | Tanpa titik setelah `1631` |
| `045.htm:146` | `1044` | `1644` | Salah ketik angka `1044.` di sumber HTML |
| `045.htm:148` | `null` | `1645` | Tanpa titik setelah `1645` |

Tidak ditemukan pertukaran baris (*row swap*) pada `045.htm`.

## 2. Koreksi Teks Arab vs Cetak PDF (`045-pdf-arabic-corrections.json`)

| Hadis | Halaman PDF | Di `045.htm` | Di Cetak PDF | Catatan |
| --- | --- | --- | --- | --- |
| `1624` | 1034 | `أَقْرِىءِ` | `أَقْرِئِ` | Alif maqsurah + hamzah terpisah dikoreksi menjadi hamzah di atas ya (`ئ`). |
| `1646` | 1049 | `يَجِىء` | `يَجِيءُ` | Alif maqsurah tanpa harakat akhir dikoreksi menjadi ya bertitik + dhammah (`يَجِيءُ`). |

## 3. Catatan Audit Visual PDF (Halaman 969–1054)

- **Pemulihan bagian yang terlewat ekstraktor kandidat**: 12 hadis yang tidak terekstrak (`1542`, `1547`, `1554`, `1563`, `1572`, `1575`, `1588`, `1596`, `1601`, `1603`, `1614`, `1616`) dan 7 hadis yang terpotong/tercampur oleh ekstraktor (`1555` kehilangan seluruh bagian awal hlm. 980; `1565` & `1598` menyerap *Penjelasan*; `1594` kehilangan 2 baris pembuka; `1607` kehilangan 3 paragraf pembuka hlm. 1020; `1615` menyerap H1616; `1628` kehilangan baris pembuka) seluruhnya dipulihkan penuh dari halaman PDF asli dan diperiksa kata demi kata.
- **Pembersihan catatan kaki & penutup terpotong OCR**: seluruh 27 catatan kaki (`1`–`27`, termasuk teks kaki yang bocor ke badan terjemahan pada H1587, H1600, H1609, H1624, dan H1627) dibersihkan; penutup kalimat yang terpotong OCR pada H1573, H1597, H1618, H1645 (tiga kali `Nabi ﷺ?'`), dan H1649 dipulihkan sesuai gambar halaman PDF.
- **Struktur paragraf & diakritik**: jeda paragraf (`\n\n`) dipulihkan sesuai cetakan asli (termasuk 7 paragraf pada H1555, 14 paragraf kisah Ummu Zar'in pada H1590, 8 paragraf kisah Abu Dzar pada H1607, 6 paragraf pada H1627, dan 5 paragraf pada H1619 & H1624); diakritik `tsarîd` (H1588), `lam yakunilladzîna kafarû` (H1602), `Asyhadu an lâ ilâha illallah wa anna Muhammadar rasûlullah` (H1607), `rûhul qudus` (H1616), dan `An-Nûr` (H1619) dipertahankan bersih.
- **Kekhasan cetak asli PDF yang dicatat**:
  - **Salah cetak di PDF**: `orang-rang` (H1540), `sahabanya` & kutip rangkap (H1541), sitasi `Nabi sﷺ` dibersihkan menjadi `Nabi ﷺ` (H1554, H1562, H1566, H1579, H1592, H1632), nomor Arab duplikat `١٥٨٨` untuk H1589 (hlm. 1000), `pesang` alih-alih `pedang` (H1591), terjemahan mencetak `Sa'ad bin Ubadah` sementara matan Arab mencetak `سعد بن معاذ` (H1605), `memukul dadaku dengan lalu mendoakanku` melewatkan `tangannya` (H1608), `tempat buat hajat` (H1610), `Aauthas` (H1624), `dalm` (H1638), kurung rangkap tiga `(9)))` (H1646).
  - **Ketidakselarasan sitasi Indonesia vs takhrij Arab di cetak PDF**: H1552 (melewatkan `Iblis`), H1557 (bab 120 vs Arab 102), H1565 (diakhiri `(13).`), H1566 (Kitab 62 vs Arab 63), H1611 (Kitab `"Jihad" (19)` vs Arab Kitab 19 *Tahajjud*), H1622 (bab 14 vs Arab 141).
