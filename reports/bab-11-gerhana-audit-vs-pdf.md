# Audit Bab 11: Kitab Salat Gerhana (Kusuf) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `011` (Bab 11 pada aplikasi / Bab 10 "Shalat Gerhana" pada cetakan PDF): 11 hadis bernomor 520–530. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 307–316, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 10 halaman cetak PDF (307–316) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 11 hadis (520–530). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-11-gerhana-verification.csv).

## Perubahan aplikasi

- **1 terjemahan HTML** (528) diganti dengan penyalinan visual penuh dari PDF; 10 terjemahan PDF lama diperiksa ulang secara visual dan dibersihkan secara menyeluruh. Kini 11/11 hadis kitab `011` berlabel sumber PDF dan berurutan 520–530.
- **Pemulihan teks terpotong dan pembersihan kontaminasi OCR berat**:
  - Hadis 520 (hlm. 307): memulihkan awal narasi yang terpotong OCR (`Aisyah menceritakan, "Pernah terjadi `) dan honorifik `ﷺ`.
  - Hadis 525 (hlm. 313–314): membuang kontaminasi judul bab `PANGGILAN UNTUK SHALAT GERHANA: ASH-SHALATU JAMI'AH` yang tersisip di tengah matan, membersihkan `Abbas?g` dan `febih`, memulihkan `ﷺ` dan 10 paragraf.
  - Membersihkan artefak OCR lain: `Sami'alldhu`/`Uika` (521), `Aisyah ^` (522), `dan siksa` → `dari siksa` (523), `Asma' &`/`"llmu"`/`la diutus` (524), `®`/`shalatlahl` (529), serta tanda kutip dan spasi sitasi pada 526, 527, dan 530.
- **6 hadis (7 koreksi) Arab HTML sesuai cetak PDF (`data/verified/011-pdf-arabic-corrections.json`)**:
  - 520: `أَنْ يَزْنِىَ عَبْدُهُ أَوْ تَزْنِىَ أَمَتُهُ` → `أَنْ يَزْنِيَ عَبْدُهُ أَوْ تَزْنِيَ أَمَتُهُ` (hlm. 307)
  - 522: `رَأَيْتُمُونَي` → `رَأَيْتُمُونِي` (hlm. 309)
  - 523: `عَائَشَةُ` → `عَائِشَةُ` dan `دُونَ الرَّكوعِ الأَوَّلِ` → `دُونَ الرُّكُوعِ الأَوَّلِ` (hlm. 310)
  - 525: `قِيَامًا طَويِلاً` → `قِيَامًا طَوِيلاً` (hlm. 313)
  - 528: `وِاسْتِغْفَارِهِ` → `وَاسْتِغْفَارِهِ` (hlm. 315)
  - 530: `كَسَفَتِ الشَّمْسِ` → `كَسَفَتِ الشَّمْسُ` (hlm. 316)

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 520 | 307 | Cetakan PDF menulis salah ketik `mengangungkan-Nya` (kelebihan huruf `n`). |
| 521 | 308 | Teks Arab cetak PDF (dan HTML) menulis `ثُمَّ قَالَ فِي الرَّكْعَةِ الآخِرَةِ` (pada sebagian riwayat `فَعَلَ`). |
| 522 | 309 | Sitasi Indonesia mencetak `Kitab: "Amalan dalam Shalat" (10)`, sedangkan sitasi Arab mencetak `٢١` (21). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/011-pdf-translations.json`, koreksi Arab di `data/verified/011-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/011-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
