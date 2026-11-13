# Pemeriksaan font dan header, 13 November 2026

Lingkup: font Latin, judul katalog, dan penghapusan deskripsi serta nama pengelola dari header. Skill: impeccable (typeset), design-taste-frontend (penyempurnaan komponen aplikasi), antislop selama pengerjaan.

## Keputusan

- Crimson Text menggantikan Gelasio karena karakter tipografi buku cocok dengan koleksi kitab ini. Aset regular dan bold sudah tersedia lokal, sehingga pembacaan offline tetap berjalan.
- Judul dan nama kitab memakai bold; terjemahan memakai regular dengan tinggi baris 1,65 agar paragraf panjang lebih ringan dibaca.
- Header katalog langsung menyebut Al-Lu’lu’ wal Marjan. Deskripsi yang diminta dihapus; kredit dan kontak berada di footer yang sudah ada.
- Palet teal, susunan katalog, dan font Arab mengikuti identitas aplikasi yang sudah ada.
- ENERGY 1 / RHYTHM 1 / MOTION 1: tampilan tenang, daftar konsisten, gerakan terbatas pada umpan balik kontrol.

## Bukti pemeriksaan

- PASS font: Chrome memuat Crimson Text lokal pada 1440, 768, dan 390 piksel; pemeriksaan `document.fonts` dan computed style berhasil.
- PASS header: judul baru tampil satu baris pada ketiga lebar dan tetap benar setelah kembali dari pembaca ke katalog. Deskripsi serta byline header tidak ada dalam DOM; kredit footer tetap tersedia.
- PASS responsive: tidak ada overflow horizontal pada katalog maupun pembaca pada ketiga lebar. Tombol ikon berukuran 44 × 44 piksel.
- PASS perilaku terkait: pencarian kitab, hasil kosong, buka kitab, sebelumnya/berikutnya, buka/tutup pencarian hadis, buka/tutup pengaturan, semua preset, reset, dan kembali ke katalog diuji pada ketiga lebar; tidak ada exception JavaScript.
- PASS inspector aplikasi: sebelum dan sesudah perubahan masing-masing 0 FAIL / 0 WARN pada 1440, 768, dan 390 piksel. Screenshot katalog lengkap serta pembaca desktop dan mobile diperiksa secara visual.
- PASS build: `npm run build` berhasil; `npm test` lulus 9/9; `git diff --check` bersih.

Pemindai sumber generik taste-skill menandai border panel dan pemisah daftar lama. Aturan app-screens bagian 13 secara eksplisit memperbolehkannya sebagai struktur aplikasi. Detector Impeccable hanya memberi advisory warna preset, peringatan kontras, dan bayangan animasi yang telah ada; perubahan ini tidak menambah warna. Pemeriksaan ini bukan klaim audit ulang seluruh isi hadis atau seluruh aksesibilitas aplikasi.

## Penilaian visual

ROUND 1

Seen in one second: nama koleksi dan daftar kitab yang bisa langsung dibuka.

Idea (one sentence): tipografi buku pada nama koleksi dan bacaan menghubungkan antarmuka dengan kitab cetak.

Live thing: pencarian kitab dan pembaca hadis yang sudah tersedia.

Layout words by section: header=nama koleksi / katalog=daftar yang dapat dicari / pembaca=Arab dan terjemahan / footer=kredit dan kontak.

Scores: design 7.5 · usability 8 · creativity 6.5 · content 8 → overall 7.5.

Caps applied: aturan landing page mengenai gambar dan animasi tidak dipakai pada aplikasi baca; tidak ada penambahan gambar atau klaim konten.

Top three problems (most visible first), each with the screenshot it shows in and the fix:

1. Tidak ada masalah baru yang perlu diperbaiki pada lingkup font dan header di `after/mobile-fold.jpg`.
2. Judul kitab panjang pada topbar pembaca mobile memakai elipsis yang sudah ada; judul lengkap tersedia di isi pembaca (`after/reader-390.png`).
3. Metadata tetap lebih kecil daripada nama kitab untuk mendukung pemindaian daftar (`after/desktop-fold.jpg`); penyesuaian skala menyeluruh berada di luar perubahan ini.

Screenshot dan laporan otomatis tersimpan lokal di `.taste-skill/before/` dan `.taste-skill/after/` (diabaikan Git).

## Pembaruan font Arab

Noto Naskh Arabic menggantikan Tahoma sebagai font utama teks Arab, label Arab, dan nama koleksi di sidebar. Matan dan judul Arab memakai weight 500 agar goresan tidak terlalu tebal. Ukuran dasar minimum menjadi 34,4 piksel dan tinggi baris menjadi 1,9 untuk memberi ruang pada titik dan harakat; referensi Arab memakai 20 piksel. Teks dan harakat dalam data tidak diubah.

Sumber aset: [Google Fonts / Noto Naskh Arabic](https://github.com/google/fonts/tree/main/ofl/notonaskharabic), lisensi SIL Open Font License disertakan dalam `assets/fonts/noto-naskh-arabic-OFL.txt`. File variable font sekitar 300 KB disimpan lokal untuk penggunaan offline. [Deskripsi resmi Noto](https://github.com/notofonts/noto-docs/blob/main/docs/descriptions/NotoNaskhArabic.md) menjelaskan jenis Naskh ini cocok untuk teks Arab dan dipasangkan dengan serif.

- PASS pemuatan: Chrome `CSS.getPlatformFontsForNode` memastikan glyph matan dirender oleh custom font Noto Naskh Arabic, bukan fallback, pada 1440, 768, dan 390 piksel.
- PASS responsif: ukuran 80%, 100%, dan 150% diuji pada ketiga lebar tanpa overflow horizontal.
- PASS visual: enam screenshot tema terang/gelap pada ketiga lebar diperiksa, dengan titik dan harakat terpisah serta tanpa pemotongan antarbaris. Screenshot lokal ada di `.taste-skill/arabic/`.
- PASS teknis: build statis berhasil, detector Impeccable pada lingkup tipografi tidak memiliki temuan, dan browser tidak melaporkan exception JavaScript.
