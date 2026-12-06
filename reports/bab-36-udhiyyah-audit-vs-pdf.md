# Audit Bab 36: Kitab Udhiyyah (Korban) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `036` (Bab 36 "Kitab Udhiyyah (Korban)"; tercetak sebagai "BAB 37 SEMBELIHAN" pada PDF): **12 hadis** bernomor **1280–1291**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **801–808** (8 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 8 halaman cetak PDF (801–808) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 12 hadis (1280–1291). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-36-udhiyyah-verification.csv).

## Perubahan aplikasi

- **12 terjemahan PDF terverifikasi visual penuh** (`data/verified/036-pdf-translations.json`).
- **1 hadis (1 koreksi) Arab HTML sesuai cetak PDF (`data/verified/036-pdf-arabic-corrections.json`)**:
  - **1286**: `بَالْقُدُورِ` → `بِالْقُدُورِ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1280 | 801 | Sitasi PDF mencetak tiga kurung tutup `(23)))` (dinormalkan ke `(23))`). |
| 1281, 1285, 1286, 1289 | 802, 804, 805, 807 | Cetakan PDF memuat kurung tutup ganda pada penjelasan dalam tanda kurung (mis. `(Id))`, `(untuk menyembelih))`, `(Tasyriq))`). |
| 1282 | 803 | Sitasi Arab mencetak kitab `١٣` (*Al-'Idain*) sedangkan Indonesia mencetak `(40)`, disertai tanda petik ganda berlebih setelah `kurban"`. |
| 1283 | 803 | Sitasi bab PDF mencetak tanda petik ganda berlebih setelah `selainnya"`. |
| 1284 | 803 | Sitasi Arab mencetak kitab `٨٣` sedangkan Indonesia mencetak `(73)`. |
| 1286 | 805 | Sitasi Arab mencetak kitab `٤٧` (*Asy-Syirkah*) sedangkan Indonesia mencetak `"Kerja Sama" (72)`. |
| 1287 | 806–807 | Terjemahan PDF mencetak `makan daging kurban tersebut dengan minyak` (matan Arab `يَأْكُلُ بِالزَّيْتِ ... مِنْ أَجْلِ لُحُومِ الْهَدْيِ` — makan dengan minyak demi menghindari daging hadyu). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/036-pdf-translations.json`, koreksi Arab di `data/verified/036-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/036-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
