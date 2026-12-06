# Audit Bab 18: Kitab Susuan terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `018` (Bab 18 pada aplikasi / Bab 17 "Susuan" dan Bab 18 "Anak Milik Majikan dari Budak Wanita" pada cetakan PDF): **20 hadis** bernomor **916–935**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **539–552** (14 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 14 halaman cetak PDF (539–552) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 20 hadis (916–935). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara catatan kaki (1 pada hadis 927) dan kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-18-susuan-verification.csv).

## Perubahan aplikasi

- **Perbaikan bug struktural judul bab tertukar pada `018.htm` (`tools/build.mjs`)**:
  - Baris `018.htm:19` (`القسم بين الزوجات...`) dan `018.htm:21` (`جواز هبتها نوبتها لضرتها`) tertukar sel Indonesianya pada HTML sumber (`BAB: BOLEH MEMBERIKAN BAGIAN...` vs `BAB: PEMBAGIAN BERMALAM...`). `parseRows` menukar kembali kedua sel Indonesia tersebut ke pasangan Arabnya tanpa mengubah HTML sumber.
- **20 terjemahan PDF terverifikasi visual penuh** (`data/verified/018-pdf-translations.json`): 4 menggantikan teks HTML dan 16 membersihkan impor PDF lama (termasuk membuang penanda catatan kaki `1` pada hadis 927 dan merapikan spasi `hal:hartanya` → `hal: hartanya` pada hadis 928).
- **Perbaikan erratum non-kata cetak PDF yang jelas**:
  - `Persaksiaan` → `Persaksian` pada sitasi hadis 916 (hlm. 539) dan 921 (hlm. 542).
- **2 hadis (2 koreksi) Arab HTML sesuai cetak PDF (`data/verified/018-pdf-arabic-corrections.json`)**:
  - **916** (hlm. 539): `يَسْتَأْذِنَ فِي بَيْتِ حَفْصَةَ` → `يَسْتَأْذِنُ فِي بَيْتِ حَفْصَةَ`.
  - **928** (hlm. 546): `َلأرْبَعٍ:` → `لِأَرْبَعٍ:`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 917 | 540 | Sitasi Arab cetak PDF keliru menyebut `باب قوله (لا تدخلوا بيوت النبي) الآية`, sedangkan sitasi Indonesia dan HTML sesuai Bukhari (`إن تبدوا شيئاً أو تخفوه`). |
| 920 | 541–542 | Sitasi Arab mencetak bab `٢٥` (25), sedangkan sitasi Indonesia mencetak `(26)`; paragraf 1 dibuka kutip tunggal sesuai cetakan PDF. |
| 925 | 544 | Sitasi Indonesia mencetak `Apabila janda menikahi perjaka (101)` untuk teks Arab `إذا تزوج الثيب على البكر`. |
| 931 | 548 | Sitasi Arab mencetak bab `١٢١` (121), sedangkan sitasi Indonesia mencetak `(122)`; PDF meringkas ekor matan Arab (`وفي هذا الحديث أنه قال: الكيس الكيس يا جابر يعني الولد`) meski tetap menjelaskannya di kotak *Penjelasan* hlm. 548 (matan Arab lengkap HTML dipertahankan). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/018-pdf-translations.json`, koreksi Arab di `data/verified/018-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/018-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
