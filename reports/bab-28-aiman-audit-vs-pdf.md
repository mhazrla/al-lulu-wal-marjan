# Audit Bab 28: Kitab Al-Aiman (Sumpah) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `028` (Bab 28 "Kitab Al-Aiman (Sumpah)"): **19 hadis** bernomor **1066–1084**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **645–655** (11 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 11 halaman cetak PDF (645–655) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 19 hadis (1066–1084). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-28-aiman-verification.csv).

## Perubahan aplikasi

- **19 terjemahan PDF terverifikasi visual penuh** (`data/verified/028-pdf-translations.json`).
- Perbaikan tukar sel HTML `028.htm` baris 11 dan 12 pada `tools/build.mjs` (hadis `1072` seratus istri dan `1073` tujuh puluh istri yang tertukar nomor & terjemahannya).
- 3 perbaikan nomor kosong (`data/verified/028-number-overrides.json`): `028.htm:2` → `1066`, `028.htm:20` → `1077`, `028.htm:25` → `1081`.
- **4 hadis (4 koreksi) Arab HTML sesuai cetak PDF (`data/verified/028-pdf-arabic-corrections.json`)**:
  - **1066**: `مُنْذَ` → `مُنْذُ`.
  - **1068**: `وَالَّلاتِ` → `وَاللاَّتِ`.
  - **1070**: `يَأَكُل` → `يَأْكُلُ`.
  - **1080**: `قَالَ رَسُولَ اللهِ` → `قَالَ رَسُولُ اللهِ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1073 | 649–650 | Sitasi Arab & Indonesia PDF mencetak kitab `60` sebagai `الطلاق` / `"Talak"` (padahal kitab 60 Bukhari adalah `الأنبياء` / Para Nabi). |
| 1077 | 651–652 | Sitasi Arab & Indonesia PDF mencetak kitab `2` sebagai `الأيمان` / `"Sumpah"` (padahal kitab 2 Bukhari adalah `الإيمان` / Iman). |
| 1083 | 654 | Cetak Arab PDF hlm. 654 mencetak `قَوَّمَ` (aktif), sedangkan HTML mempertahankan `قُوِّمَ` (pasif) sesuai terjemahan `harus ditaksir`. |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/028-pdf-translations.json`, koreksi Arab di `data/verified/028-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/028-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
