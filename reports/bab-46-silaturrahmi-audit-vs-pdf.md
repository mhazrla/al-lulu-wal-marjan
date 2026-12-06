# Audit Bab 46 (`046.htm` — Kitab Adab Sopan Santun, Hubungan Silaturrahmi, Taat Bakti) vs PDF

- **Cakupan**: Hadis **1652–1694** (43 hadis)
- **Sumber PDF**: `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` (SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`), halaman **1055–1086** (32 halaman dirender PNG dan diperiksa visual satu per satu; hlm. 1086 kosong pemisah bab).
- **Artefak terverifikasi**:
  - `data/verified/046-pdf-translations.json` (43/43 hadis)
  - `data/verified/046-number-overrides.json` (2 perbaikan nomor kosong)
  - `data/verified/046-audit-sources.json` (sidik SHA-256 Arab & terjemahan, rentang halaman PDF)
  - `reports/bab-46-silaturrahmi-verification.csv`

## 1. Perbaikan Nomor Kosong HTML (`046-number-overrides.json`)

| Baris HTML | Nomor Lama | Nomor Benar | Penyebab di `046.htm` |
| --- | --- | --- | --- |
| `046.htm:40` | `null` | `1676` | Nomor hadis hilang sama sekali pada baris HTML |
| `046.htm:41` | `null` | `1677` | Nomor hadis hilang sama sekali pada baris HTML |

Tidak ditemukan pertukaran baris (*row swap*) maupun kesalahan cetak Arab pada `046.htm`.

## 2. Catatan Audit Visual PDF (Halaman 1055–1086)

- **Ekstraksi ulang dari `raw.txt`**: 8 hadis (`1656`, `1659`, `1667`, `1673`, `1674`, `1690`, `1692`, `1693`) — termasuk `1656` yang sempat menyerap *Penjelasan* di kandidat — dipulihkan penuh dari halaman PDF asli.
- **Pembersihan catatan kaki & struktur khusus**: 4 penanda catatan kaki (`1` pada H1656, `2` pada H1659, `3` pada H1668, `4` pada H1671) dihapus; 5 paragraf kisah Juraij + `Nabi Isa a.s.` (H1654), baris isti'adzah Arab `أَعُوْذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ` sesuai tata letak cetak hlm. 1075 (H1677), diakritik `Hûd` (H1668), serta ligatur `'Azza wa Jalla` pada sitasi H1693–H1694 dipulihkan bersih.
- **Kekhasan cetak PDF yang dicatat**: `mendzalimin` (H1667), `celanya` & `jadikanalah` & `Nabi sﷺ:` (dibersihkan ke `Nabi ﷺ:`, H1673), kurung rangkap tiga `(76)))` (H1677), serta ketidakselarasan nomor Kitab/Bab Arab vs Indonesia pada H1658 (75 vs 78), H1662 (57 vs 75), H1665 (bab 2 vs 6), H1675 (bab 69 vs 68), dan H1690 (mencetak Kitab `(69)` alih-alih `(96)`).
