# Audit Bab 22: Kitab Jual Beli terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `022` (Bab 22 "Kitab Jual Beli"): **34 hadis** bernomor **965–998**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **585–602** (18 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 18 halaman cetak PDF (585–602) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 34 hadis (965–998). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-22-jual-beli-verification.csv).

## Perubahan aplikasi

- **34 terjemahan PDF terverifikasi visual penuh** (`data/verified/022-pdf-translations.json`).
- Perbaikan struktur HTML `022.htm` pada `tools/build.mjs`: penukaran judul seksi baris 23/25 (`الصدق في البيع والبيان` vs `من يخدع في البيع`) serta pemindahan judul seksi `BAB: MENYEWAKAN TANAH` dari baris 40 ke baris 42 (`كراء الأرض`) dan pemulihan judul baris 40.
- Perbaikan bug regex `honorifik-saw` pada `tools/build.mjs` (menambahkan batas kata `\b` akhir) sehingga kata Indonesia berawalan `saw-` (`sawah`, `sawo`, `sawi`, `sawiq`) tidak lagi rusak menjadi `ﷺ`.
- 3 perbaikan nomor (`data/verified/022-number-overrides.json`): `022.htm:26` → `981` (kosong), `022.htm:28` → `982` (duplikat `965`), `022.htm:29` → `983` (duplikat `966`).
- **3 hadis (3 koreksi) Arab HTML sesuai cetak PDF (`data/verified/022-pdf-arabic-corrections.json`)**:
  - **974**: `مَالَكٍ` → `مَالِكٍ`.
  - **990**: `بِكَيْلِ طَعَامِ،` → `بِكَيْلِ طَعَامٍ،`.
  - **997**: `أَزْرِعُوهَاَ` → `أَزْرِعُوهَا`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 973 | 590 | Terjemahan PDF mencetak `Rasulullah bersabda` tanpa `ﷺ`; sitasi Arab mencetak bab `٦٨` sedangkan Indonesia mencetak `(70)`. |
| 976 | 591 | Teks Arab PDF mencetak `عَبْدِ اللهِ بْنِ عُمَرَ` sedangkan terjemahan PDF mencetak `Ibnu Abbas`. |
| 985 | 594–595 | Sitasi Arab mencetak bab `٨٢` sedangkan Indonesia mencetak `(72)`. |
| 986 | 595 | Terjemahan PDF mencetak `Sahl bin Abi Hatmah` (tanpa huruf `s`). |
| 987 | 595 | Sitasi Indonesia PDF mencetak `menum` (dibanding `minum` pada hadis 992). |
| 996 | 600–601 | Terjemahan PDF menerjemahkan `التِّبْنِ` (jerami) menjadi `tepung`. |
| 997 | 601 | Terjemahan PDF mencetak `Rafi' bin Hudaij` (dibanding `Khadij` pada hadis lain). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/022-pdf-translations.json`, koreksi Arab di `data/verified/022-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/022-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
