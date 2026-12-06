# Audit Bab 4: Kitab Haidh terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `004` (Bab 4 pada aplikasi / Bab 3 "Haid" pada cetakan PDF): 45 hadis bernomor 168–212. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak 143–160, SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 18 halaman PDF (143–160) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 45 hadis (168–212). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1–12) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-04-haidh-verification.csv).

## Perubahan aplikasi

- **29 terjemahan HTML** (168–169, 171, 174, 177–179, 181, 186–199, 201, 205–208, 211–212) diganti dengan penyalinan visual dari PDF beserta sitasi lengkap dan pemisah paragraf. Kini 45/45 hadis kitab `004` berlabel sumber PDF.
- **Perbaikan pemotongan awal kalimat**: awal terjemahan yang sebelumnya terpotong dipulihkan pada hadis 170 (`Ummu Salamah...`), 180 (`Ummu Salamah...`), 185 (`Aisyah pernah ditanya saudaranya sesusuan...`), dan 204 (`Abdullah bin Zaid bin Ashim Al-Anshari...`).
- **Pembersihan kontaminasi catatan kaki & artefak OCR**: catatan kaki 11 yang sebelumnya masuk ke tengah teks hadis 209 dibuang; artefak OCR seperti `jf£` (170), `jfe` (172), `keluardari` (175), `"llmu"` (180), `ialu`/`Ialu` (183, 185), `^` (184), `$&` (200), `gandum i,`/`(51 ))` (202), `[A)` (203), `Abu 3uhaim`/`Bi'r 3amal` (209), dan `Subhdnallahl` (210) dibersihkan.
- **11 koreksi Arab HTML sesuai cetak PDF** (`data/verified/004-pdf-arabic-corrections.json`):
  - 185: memulihkan frasa yang hilang `سَأَلَهَا أَخُوهَا عَنْ غُسْلِ` → `سَأَلَهَا أَخُوهَا مِنَ الرَّضَاعَةِ عَنْ غُسْلِ` (hlm. 148)
  - 189: `فَقُلْتُ تَتَبَعِي بِهَا` → `فَقُلْتُ تَتَبَّعِي بِهَا` (hlm. 150)
  - 191: `حديث عَائَشَةَ` → `حديث عَائِشَةَ` (hlm. 150)
  - 192: `أَتَجْزِي إِحْدَانَا` → `أَتُجْزِي إِحْدَانَا` (hlm. 151)
  - 193: `بِنْتِ أَبِي طَالِبِ` → `بِنْتِ أَبِي طَالِبٍ` (hlm. 151)
  - 195: menghapus garis miring nyasar `عُرْيانًا/ صلى الله عليه وسلم` → `عُرْيَانًا صلى الله عليه وسلم` (hlm. 153)
  - 202: `وَلَمْ يَتَوَّضَّأْ` → `وَلَمْ يَتَوَضَّأْ` (hlm. 155)
  - 206: `فَقَامَ رَسُولُ اللهِ صلى الله عليه وسلم حِينَ أَصْبَحَ` → `فَنَامَ رَسُولُ اللهِ صلى الله عليه وسلم حَتَّى أَصْبَحَ` (hlm. 157, selaras pula dengan terjemahan "tertidur hingga pagi")
  - 207: `إِنَمَا كَانَ يَكْفِيكَ` → `إِنَّمَا كَانَ يَكْفِيكَ` (hlm. 158)
  - 209: `أَبِي جُهَيْمِ بْنِ الْحرِثِ` → `أَبِي جُهَيْمِ بْنِ الْحَارِثِ` (hlm. 159)
  - 212: `قَال:` → `قَالَ:` (hlm. 160)
- Nomor urut hadis 168–212 utuh tanpa nomor kosong atau duplikat.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 172 | 144 | Sitasi Indonesia mencetak nomor bab `(59)`, sedangkan sitasi Arab mencetak `3 باب لا يدخل البيت إلا لحاجة`. |
| 179 | 146 | Sitasi Indonesia mencetak nomor bab `(24)`, sedangkan sitasi Arab mencetak `34 باب الجنب يخرج ويمشي في السوق وغيره`. |
| 189 | 149–150 | Cetakan PDF memuat salah ketik ringan `denganya` dan `manarik`. |
| 190–191 | 150–151 | Terjemahan PDF menerjemahkan `عِرْقٌ` (urat/pembuluh darah) menjadi "keringat". |
| 193 | 151–152 | **Kesalahan makna penting pada cetak PDF**: `أَجَرْتُهُ` (telah kuberi perlindungan) diterjemahkan "telah memberi ganti rugi", `فُلَانَ بْنَ هُبَيْرَةَ` menjadi "Abu Hubairah", dan `قَدْ أَجَرْنَا مَنْ أَجَرْتِ` (kami melindungi orang yang engkau lindungi) diterjemahkan "Kami telah setuju dengan apa yang kamu berikan". Dipertahankan mengikuti redaksi PDF dan dicatat agar pembaca mengetahuinya. |
| 200–202 | 155 | Terjemahan PDF menerjemahkan `كَتِف` (bahu/lengan atas kambing) menjadi "paha kambing". |
| 204 | 156 | Sitasi Indonesia mencetak nomor bab `(59)`, sedangkan sitasi Arab mencetak `4 باب لا يتوضأ من الشك حتى يستيقن`. |
| 206 | 156–157 | Sitasi Indonesia cetakan PDF memuat salah ketik `Abdullah nin Yusuf telah bercertia kepada kami (1)`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/004-pdf-translations.json`, koreksi Arab di `data/verified/004-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/004-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, dan teks Arab belum berubah.
