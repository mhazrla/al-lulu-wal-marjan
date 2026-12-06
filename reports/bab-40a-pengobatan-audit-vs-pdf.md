# Audit Bab 40A: Kitab Pengobatan terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `040a` (Kitab Pengobatan, lanjutan BAB 41 SALAM pada PDF): **38 hadis** bernomor **1411–1448**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **880–902** (23 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 23 halaman cetak PDF (880–902) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 38 hadis (1411–1448). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dan penanda catatan kaki dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-40a-pengobatan-verification.csv).

## Perubahan aplikasi

- **38 terjemahan PDF terverifikasi visual penuh** (`data/verified/040a-pdf-translations.json`).
- **Koreksi Arab HTML**: tidak ditemukan kesalahan huruf/spasi/harakat tampak pada `040a` terhadap cetak PDF.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 1421 | 886 | Sitasi Arab mencetak kitab `٧٦` (*Ath-Thibb*) sedangkan Indonesia mencetak `(79)`. |
| 1426 | 888 | Sitasi Arab mencetak bab `٢٨` sedangkan Indonesia mencetak `(27)`. |
| 1433 | 892 | Sitasi Arab mencetak kitab `٦٠` (*Al-Anbiya'*) sedangkan Indonesia mencetak `(70)`. |
| 1436 | 896 | Sitasi PDF tidak mencetak kurung buka `(` sebelum `HR.` (dinormalkan ke `(HR.`). |
| 1445 | 900 | Sitasi bab PDF mencetak salah ketik `mencetitakan` (seharusnya `menceritakan`). |
| 1411, 1412, 1419–1421, 1431, 1434, 1435, 1437, 1438, 1441 | 880–899 | Cetakan PDF memuat kurung tutup ganda pada keterangan dalam tanda kurung (mis. `(benar))`, `(kay))`, `(janin))`). |

## Bukti & pemeriksaan ulang

- Terjemahan terverifikasi disimpan di `data/verified/040a-pdf-translations.json` dan sidik SHA-256 per hadis di `data/verified/040a-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
