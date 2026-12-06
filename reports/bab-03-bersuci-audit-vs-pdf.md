# Audit Bab 3: Kitab Bersuci (Thaharah) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `003` (Bab 3 pada aplikasi / Bab 2 "Thaharah" pada cetakan PDF): 34 hadis bernomor 134–167. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 129–141, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 13 halaman PDF (129–141) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 34 hadis (134–167). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-03-bersuci-verification.csv).

## Perubahan aplikasi

- **23 terjemahan HTML** (136–138, 140–142, 144, 148–157, 159–160, 162–163, 166–167) diganti dengan penyalinan visual dari PDF beserta sitasi lengkap dan pemisah paragraf. Kini 34/34 hadis kitab `003` berlabel sumber PDF.
- **Perbaikan salah teks fatal pada hadis 161**: sebelumnya entri 161 memuat teks hadis 162 (Arab Badui kencing di masjid); kini dipulihkan ke larangan kencing di air menggenang sesuai PDF hlm. 139.
- **Perbaikan pemotongan awal kalimat**: awal terjemahan yang sebelumnya hilang dipulihkan pada hadis 135 (`Utsman bin 'Affan meminta diambilkan...`), 139 (seluruh bagian kolom kiri `Abdullah bin Amru berkata...`), dan 165 (`Aisyah pernah ditanya tentang mani...`).
- **Pembersihan artefak OCR**: antara lain `<8§` (147), `nerakal`/`"llmu"` (139), `beiiau`/`namunterlalu`/`iantas` (158), `Kencing Bay/` (164), serta `mencud`/`Nabi jig` (165). Catatan kaki pada hadis 150, 152, 155, 160, dan 167 dipisahkan.
- **7 koreksi Arab HTML sesuai cetak PDF** (`data/verified/003-pdf-arabic-corrections.json`):
  - 138: `فَلْيَسْتَنْثِرَ ثَلاَثًا` → `فَلْيَسْتَنْثِرْ ثَلاَثًا` (hlm. 131)
  - 139: `نَتَوَضًّأُ` → `نَتَوَضَّأُ` (hlm. 131)
  - 141: `آثَارٍ الْوُضُوءِ` → `آثَارِ الْوُضُوءِ` (hlm. 132)
  - 144: `يَشُوص فَاهُ` → `يَشُوصُ فَاهُ` (hlm. 132)
  - 145: `الْفِطْرَة خَمْسٌ` → `الْفِطْرَةُ خَمْسٌ` (hlm. 133)
  - 155: `جَرِيرٍ بْنِ عَبْدِ اللهِ` → `جَرِيرِ بْنِ عَبْدِ اللهِ` (hlm. 136)
  - 166: `تُصَلي فِيهِ` → `تُصَلِّي فِيهِ` (hlm. 140)
- Nomor urut hadis 134–167 utuh tanpa nomor kosong atau duplikat.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 134 | 129 | Sitasi Indonesia mencetak Kitab `"Air yang Menggenang" (90)`, sedangkan sitasi Arab mencetak `90 كتاب الحيل` (Kitab Al-Hiyal). |
| 136 | 130 | Cetakan PDF menempelkan `tangannyalalumencucinyatigakali.Kemudian` tanpa spasi; spasi dipulihkan pada aplikasi. |
| 138 | 131 | Terjemahan PDF tidak menyebut "tiga kali", padahal matan Arab memuat `ثَلاَثًا`. |
| 140 | 131 | Cetakan Arab PDF salah mencetak `الْمِظْهَرَةِ`; teks Arab HTML `الْمِطْهَرَةِ` benar sehingga dipertahankan. |
| 145 | 133 | Sitasi Indonesia mencetak nomor bab `(73)`, sedangkan sitasi Arab mencetak `63 باب قص الشارب`. |
| 148 | 134 | Cetakan Arab PDF mencetak `يُنِيَتْ`; teks Arab HTML `بُنِيَتْ` benar sehingga dipertahankan. |
| 150 | 134–135 | Sitasi Indonesia mencetak `Bab: Buang air besar di atas dua bata (WC) (14)`, sedangkan sitasi Arab mencetak `14 باب التبرز في البيوت`. |
| 152 | 135 | Sitasi Indonesia mencetak nomor bab `(31)`, sedangkan sitasi Arab mencetak `21 باب التيمن في الوضوء والغسل`. |
| 155 | 136–137 | Sitasi Indonesia tidak mencantumkan nomor kitab/bab (`Kitab: "Shalat", Bab: Shalat dengan memakai sepatu.`), sedangkan sitasi Arab mencantumkan `8 كتاب الصلاة: 25 باب الصلاة في الخفاف`. |
| 158 | 137–138 | Sitasi Indonesia mencetak `Kitab: "Wudhu" (4)`, sedangkan sitasi Arab mencetak `8 كتاب الصلاة: 7 باب الصلاة في الجبة الشأمية`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/003-pdf-translations.json`, koreksi Arab di `data/verified/003-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/003-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, dan teks Arab belum berubah.
