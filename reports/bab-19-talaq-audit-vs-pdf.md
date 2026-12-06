# Audit Bab 19: Kitab Talaq (Cerai) terhadap PDF

Tanggal pemeriksaan: 5 Desember 2026. Lingkup kitab `019` (Bab 19 "Talak"): **16 hadis** bernomor **936–951**. PDF sumber: `../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf`, halaman cetak **553–572** (20 halaman), SHA-256 `ed754131b9ee6ca7fd60dcde913f8c7c38748a9fc1fa50fbe200ea00083cebbf`.

## Hasil

Seluruh 20 halaman cetak PDF (553–572; hlm. 572 kosong pembatas bab) dirender menjadi gambar PNG dan diperiksa secara visual penuh untuk seluruh 16 hadis (936–951). Seluruh terjemahan, sitasi, honorifik (`ﷺ`), tanda baca, dan pemisahan paragraf (`\n\n`) disalin bersih dari gambar halaman PDF, sementara kotak *Penjelasan* dipisahkan dari matan hadis. Penelusuran Dorar.net tidak dilakukan sesuai ketetapan standar pengerjaan. Pemeriksaan ini **tidak menyertifikasi setiap huruf dan harakat teks Arab identik** dengan PDF.

Rincian per nomor: [CSV pemeriksaan](bab-19-talaq-verification.csv).

## Perubahan aplikasi

- **1 perbaikan nomor hadis (`data/verified/019-number-overrides.json`)**:
  - `019.htm:11` (`943 Aisyah...` tanpa titik) → `943`
- **16 terjemahan PDF terverifikasi visual penuh** (`data/verified/019-pdf-translations.json`): 7 menggantikan teks HTML dan 9 membersihkan impor PDF lama.
- **Perbaikan erratum non-kata/spasi cetak PDF yang jelas**:
  - `Rasululah` → `Rasulullah` (938, hlm. 554), `Rasulnya-Nya` → `Rasul-Nya` (941, hlm. 557), `telah ’diberi` → `telah diberi` (945, hlm. 564), `diriwaayatkan` → `diriwayatkan` dan `Kuraib, kepada Ummu Salamah untuk bertanya` (949, hlm. 568).
- **4 hadis (10 koreksi) Arab HTML sesuai cetak PDF (`data/verified/019-pdf-arabic-corrections.json`)**:
  - **941** (hlm. 556): `يَأَمُرَانِي` → `يَأْمُرَانِي`, `قُلْ َلأزْوَاجِكَ` → `قُلْ لِأَزْوَاجِكَ`.
  - **944** (hlm. 558): `فِي الْجَاهِلَيَّةِ` → `فِي الْجَاهِلِيَّةِ`, `دَخَلْتُ عَلَى أُمَّ سَلَمَةَ` → `دَخَلْتُ عَلَى أُمِّ سَلَمَةَ`.
  - **945** (hlm. 561–563): `اللَّتَانَ` → `اللَّتَانِ`, `فَجِئْتُ فَقْلتُ` → `فَجِئْتُ فَقُلْتُ`, `آيَةَ التَّخَيُّرِ` → `آيَةَ التَّخْيِيرِ`.
  - **950** (hlm. 568–569): `وَزْيْنَبَ ابْنَةِ` → `وَزَيْنَبَ ابْنَةِ`, `مِنْ حَاجِةٍ` → `مِنْ حَاجَةٍ`, `فِي الْجَاهِلَيَّةِ` → `فِي الْجَاهِلِيَّةِ`.

## Ketidaksesuaian yang tercetak pada PDF (dipertahankan & dicatat)

| Hadis | Halaman | Temuan pada cetakan PDF |
| ---: | ---: | --- |
| 936 | 553 | Sitasi Arab mencetak bab `١` (1), sedangkan sitasi Indonesia mencetak `(7)`. |
| 938 | 554 | Sitasi Indonesia untuk Surat At-Tahrim (66) Bab (1) mengutip terjemahan ayat Al-Maidah 87 (`Hai orang-orang yang beriman, janganlah kamu haramkan...`) alih-alih At-Tahrim 1. |
| 944 | 559–560 | Terjemahan PDF hlm. 560 menerjemahkan `غلام أسود` menjadi `pembantu Rasulullah ﷺ Aswad` dan hlm. 559 menutup pertanyaan dengan tanda titik (`merasa jengkel sepanjang hari.'`). |
| 945 | 563 | Paragraf 1 mencetak kurung pembuka tanpa penutup `(untuk menerima kebaikan?'` dan kapital `Sesungguhnya`. |
| 951 | 570–571 | Terjemahan PDF hlm. 571 menambahkan kalimat penutup `dan kami juga dilarang mengiringi jenazah.` yang tidak tercantum pada matan Arab hadis 951 hlm. 570. |

## Bukti & pemeriksaan ulang

- Nomor hadis disimpan di `data/verified/019-number-overrides.json`, terjemahan di `data/verified/019-pdf-translations.json`, koreksi Arab di `data/verified/019-pdf-arabic-corrections.json`, dan sidik SHA-256 per hadis di `data/verified/019-audit-sources.json`.
- Jalankan `node tools/audit-verified.mjs --check` setelah build untuk memastikan sidik PDF, terjemahan, teks Arab, dan CSV audit tetap cocok.
