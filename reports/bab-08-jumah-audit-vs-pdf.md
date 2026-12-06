# Audit Ulang Bab 8: Kitab Al-Jum'ah (Jumat) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `008` (Bab 8 pada aplikasi / Bab 7 "Jumat" pada cetakan PDF): 20 hadis bernomor 485–504. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 289–296, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 8 halaman cetak PDF (289–296) dirender menjadi gambar PNG dan diperiksa ulang secara visual penuh untuk seluruh 20 hadis (485–504), menggantikan berkas lama `data/jumah-pdf-translations.json` dengan paket terverifikasi `data/verified/008-*`. Catatan makna terdahulu tetap terdokumentasi di [laporan Al-Jum'ah 13 Nov 2026](jumah-audit-vs-pdf.md). Penelusuran Dorar.net baru tidak dilakukan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-08-jumah-verification.csv).

## Perubahan aplikasi

- **Perbaikan nomor bab sitasi yang keliru pada salinan lama**:
  - Hadis 498 (hlm. 295): sitasi bab `(55)` → `(35)` sesuai cetakan PDF (`Perang Hudaibiyah (35)` dan Arab `٣٥`).
- **Perapian tanda baca**: hadis 502 disesuaikan tanda seru akhir `'Shalatlah dua rakaat!'"` sesuai cetakan PDF hlm. 296.
- **4 hadis (5 koreksi) Arab HTML sesuai cetak PDF (`data/verified/008-pdf-arabic-corrections.json`)** (sebelumnya kitab `008` belum memiliki koreksi Arab):
  - 486: `الأَوَّلَينَ` → `الأَوَّلِينَ` (hlm. 289)
  - 488: `الْعَرَقَ` → `الْعَرَقُ` (hlm. 290)
  - 490: `رَسُولِ اللهِ صلى الله عليه وسلم، قَالَ:` → `رَسُولِ اللهِ صلى الله عليه وسلم، أَنَّهُ قَالَ:` (hlm. 291, memulihkan kata `أَنَّهُ` yang hilang di HTML)
  - 504: `آلَم تَنْزيلُ` → `آلم تَنْزِيلُ` dan `وَ هَلْ أَتَى` → `وَهَلْ أَتَى` (hlm. 296)

## Ketidaksesuaian yang tercetak pada PDF (dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 487 | 290 | Sitasi Indonesia mencetak `Kitab: "Azan" (5)`, sedangkan sitasi Arab mencetak `١٠` (10). |
| 489 | 291 | Sitasi Arab mencetak kitab `١٠`, sedangkan sitasi Indonesia sudah tepat `(11)`. |
| 491 | 292 | Sitasi cetak PDF menulis salah ketik `miyak wangi` (dipertahankan pembetulan `minyak wangi` sesuai tes regresi). |
| 498 | 295 | Sitasi Indonesia mencetak `Kitab: "Peperangan" (6)` (kurang angka 4 dari `64` pada sitasi Arab `٦٤`). |
| 504 | 296 | Cetakan PDF menulis `Alif lâm mâm` (dipertahankan pembetulan `Alif lam mim` sesuai tes regresi) serta menulis `dalam shalat Jumat` padahal teks Arab menyebutkan `فِي صَلاَةِ الْفَجْرِ`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/008-pdf-translations.json`, koreksi Arab di `data/verified/008-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/008-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
