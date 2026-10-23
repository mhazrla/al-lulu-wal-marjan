# Memperbarui Terjemahan Hadis

Panduan ini dipakai untuk mengoreksi terjemahan Indonesia tanpa mengubah teks Arab. Jalankan seluruh perintah dari folder `al-lulu-wal-marjan-presentasi`.

## Pilih Jalur Pembaruan

| Kebutuhan | File yang diubah | Bertahan setelah impor PDF ulang? |
| --- | --- | --- |
| Koreksi cepat untuk melihat hasil | `data/pdf-translations.json` | Tidak |
| Koreksi yang menjadi acuan tetap | `tools/import-pdf-translations.mjs` | Ya |

Jangan mengubah `data/content.js` secara langsung. Berkas tersebut merupakan hasil build dan akan selalu ditimpa oleh `node tools/build.mjs`.

Terjemahan hadis 1–5 disimpan sebagai koreksi tetap di `pdfPilotTranslations` dalam `tools/build.mjs`. Untuk memperbaiki bab pertama, ubah entri bernomor di sana lalu jalankan `npm run build:data`.

Koreksi Kitab Iman disimpan di `tools/iman-corrections.mjs`. `reviewedImanTranslations` memuat terjemahan yang telah ditinjau dari PDF dan teks Arab; `correctImanTranslation` merapikan salah ketik khusus kitab ini. Setelah mengubahnya, jalankan `npm run build:data` agar `data/content.js` diperbarui.

## Koreksi Permanen

Gunakan jalur ini untuk koreksi yang sudah ditinjau terhadap PDF. Buka `tools/import-pdf-translations.mjs`, lalu cari `reviewedMushalaTranslations`.

Koreksi visual Kitab Mushala yang sudah dicatat berada di `data/mushala-pdf-visual-corrections.json` dan diprioritaskan oleh importer. Ubah entri nomor yang sudah ada di berkas itu untuk memperbarui koreksi visual; setelah itu jalankan importer dan build seperti di bawah. Catat secara terpisah bila pembetulan adalah errata terhadap cetakan PDF, seperti hadis 340 dan 382.

Tambahkan atau ubah entri berdasarkan nomor hadis. Gunakan template literal dengan tanda backtick agar tanda kutip di dalam terjemahan tetap aman.

```js
[304, `Abdullah bin Umar berkata, "Teks terjemahan yang sudah dikoreksi." (HR. Bukhari, Kitab: "Shalat" (8), Bab: ... (32))`],
```

Aturan penulisan:

- Nomor di sebelah kiri harus sama dengan nomor hadis di aplikasi.
- Ganti singkatan salawat dalam terjemahan menjadi `ﷺ`.
- Pertahankan sitasi PDF jika tersedia.
- Jangan menambahkan atau mengubah teks Arab melalui berkas ini.
- Satu nomor hadis hanya boleh memiliki satu entri di `reviewedMushalaTranslations`.

Setelah menyimpan perubahan, jalankan:

```powershell
node tools/import-pdf-translations.mjs
node tools/build.mjs
node --test
```

Importer akan menulis data terjemahan ke `data/pdf-translations.json`; build kemudian menerapkannya ke `data/content.js` yang dibaca oleh halaman aplikasi.

## Koreksi Cepat

Untuk perubahan sementara, buka `data/pdf-translations.json`. Data menggunakan nomor hadis sebagai kunci, misalnya:

```json
"304": {
  "translation": "Teks terjemahan yang sudah dikoreksi.",
  "source": "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf",
  "confidence": "high"
}
```

Setelah itu cukup jalankan:

```powershell
node tools/build.mjs
```

Perubahan ini akan hilang apabila `node tools/import-pdf-translations.mjs` dijalankan lagi. Pindahkan koreksi yang sudah final ke `reviewedMushalaTranslations` agar permanen.

## Memeriksa Hasil

Buka `index.html` setelah build. Untuk memeriksa data tanpa membuka browser, jalankan tes:

```powershell
node --test
```

Hasil pencocokan dan entri yang belum dapat dipastikan tersedia di `reports/pdf-translation-import.csv`. Jika importer gagal menemukan PDF, pastikan berkas `Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf` berada satu folder di atas proyek presentasi.

## Contoh Alur Aman

1. Cocokkan teks terjemahan dengan PDF pada nomor hadis yang ingin diperbaiki.
2. Tambahkan koreksi ke `reviewedMushalaTranslations`.
3. Jalankan importer, build, lalu tes.
4. Buka `index.html` dan lompat ke nomor hadis tersebut untuk memeriksa tampilan akhir.
