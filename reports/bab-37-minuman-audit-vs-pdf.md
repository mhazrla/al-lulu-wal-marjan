# Audit Bab 37: Kitab Minuman terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `037` (Bab 37 "Kitab Minuman"; tercetak sebagai "BAB 38 MINUMAN" pada PDF): **45 hadis** bernomor **1292–1336**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **809–838** (30 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 30 halaman cetak PDF (809–838) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 45 hadis (1292–1336). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-37-minuman-verification.csv).

## Perubahan aplikasi

- **45 terjemahan PDF terverifikasi visual penuh** (`data/verified/037-pdf-translations.json`).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `037` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1292 | 810 | Terjemahan PDF mencetak `Baitullah, tempat Hamzah berada` (matan Arab `الْبَيْتَ` / rumah tersebut). |
| 1293 | 811 | Sitasi Arab mencetak kitab `٤٦` (*Al-Mazhalim*) sedangkan Indonesia mencetak `(36)`. |
| 1294, 1295 | 812 | Sitasi Arab mencetak bab `١١` sedangkan Indonesia mencetak `(3)`; pada 1295 terjemahan juga mencetak `Abdullah bin Abu Qatadah` dan `dalam satu wadah` (matan Arab `أَبِي قَتَادَةَ` dan `عَلَى حِدَةٍ` / terpisah). |
| 1298 | 813 | Terjemahan PDF mencetak salah ketik `brahim` (tanpa `I`) dan `angur` (seharusnya `anggur`). |
| 1301, 1303, 1306, 1309 | 815–820 | Sitasi Indonesia mencetak kitab `(71)` padahal Arab mencetak kitab `٤` (1301) dan `٧٤` (1303, 1306, 1309). |
| 1302 | 815 | Sitasi Arab mencetak bab `٦٠` sedangkan Indonesia mencetak `(3)`; terjemahan mencetak `kurma` untuk `الْعَسَلِ` (madu). |
| 1304, 1305 | 817 | Sitasi Arab mencetak kitab `٦٧` (*An-Nikah*) sedangkan Indonesia mencetak `(74)`. |
| 1312 | 821 | Sitasi Arab mencetak kitab `٧٩` bab `٤٩` sedangkan Indonesia tertukar menjadi kitab `(49)` bab `(79)`. |
| 1313 | 821 | Terjemahan PDF mencetak salah ketik `bismilillah` (seharusnya `bismillah`). |
| 1316 | 823 | Sitasi PDF tidak mencantumkan nomor kitab `(4)` baik pada Arab maupun Indonesia. |
| 1318 | 824 | Sitasi Arab mencetak bab `٤` sedangkan Indonesia mencetak `(26)`. |
| 1320, 1322 | 824, 826 | Sitasi Indonesia mencetak kitab `(74)` padahal Arab mencetak kitab `٧٠` (1320) dan `٦٤` (1322). |
| 1321 | 825 | Sitasi bab PDF mencetak salah ketik `penjual danging` (seharusnya `daging`). |
| 1322, 1323, 1324, 1329, 1330 | 826–833 | Terjemahan PDF mencetak beberapa penyebutan `Rasulullah`/`Nabi` tanpa simbol `ﷺ`; pada 1329 sitasi PDF juga tanpa tanda kurung buka `(` (dinormalkan ke `(HR.`). |
| 1328 | 831 | Sitasi Arab mencetak kitab `٦٥` surat `٢` bab `٤` sedangkan Indonesia mencetak kitab `(74)` surat `(3)` bab `(26)`. |
| 1331 | 834 | Sitasi Arab mencetak bab `٢٨` sedangkan Indonesia mencetak `(38)`. |
| 1293, 1294, 1296–1298, 1300, 1310, 1317, 1318, 1325, 1328, 1332, 1336 | 811–838 | Cetakan PDF memuat kurung tutup ganda pada keterangan dalam tanda kurung (mis. `(kurma basah))`, `(ketika minum))`, `(tidak memakannya))`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/037-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/037-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
