# Tadzkirah

Offline-capable bilingual (Arabic and Indonesian) multi-kitab digital library and reading app, featuring classic Islamic works side by side with verified translations, book covers, author attribution, and publisher metadata.

Live site: [tadzkirah.mhazrla.workers.dev](https://tadzkirah.mhazrla.workers.dev)

## Included Kitabs

- **Al-Lu'lu' wal Marjan** (*Muttafaqun 'Alaih*, Sahih al-Bukhari and Sahih Muslim), by **Muhammad Fuad Abdul Baqi** (Publisher: Beirut Publishing): Complete 56 books and 1,906 hadiths.
  - Sumber Arab: [Al-Lu'lu' wal Marjan fima Ittafaqa 'alaihi asy-Syaikhan (Archive.org)](https://archive.org/details/03_20220504_20220504_1121)
  - Sumber Terjemahan: [Muttafaqun 'Alaih Shahih Bukhari Muslim (Archive.org)](https://archive.org/details/MuttafaqunAlaihShahihBukhariMuslim_201902)
- **Fawaidul Fawaid**, by **Ibnu Qayyim al-Jauziyyah**, tahqiq **Syaikh 'Ali bin Hasan al-Halabi** (Indonesian edition: Pustaka Imam Asy-Syafi'i; Arabic edition: Dar Ibn al-Jauzi): Incremental release covering Bab 1-9 (103 pasals total: Bab 1 *Aqidah dan Tauhid* with 29 pasals; Bab 2 *Al-Qur'an dan Tafsir* with 31 pasals; Bab 3 *Hadits Nabawi* with 6 pasals; Bab 4 *Ushul Fiqih* with 2 pasals; Bab 5 *Keutamaan Ilmu dan Iman* with 7 pasals; Bab 6 *Hati dan Amalannya* with 11 pasals; Bab 7 *Keimanan dan Kekufuran* with 4 pasals; Bab 8 *Dosa dan Maksiat* with 7 pasals; Bab 9 *Untuk Semua Orang yang Berjalan Menuju Allah* with 6 pasals).
  - Sumber Arab: [Fawaidul Fawaid li Ibn Qayyim al-Jauziyyah (Archive.org)](https://archive.org/details/alfawaed_201511)
  - Sumber Terjemahan: [Fawaidul Fawaid Ibnu Qayyim (Archive.org PDF)](https://archive.org/download/kumpulan-buku-islami/Fawaidul%20Fawaid%20Ibnu%20Qayyim.pdf)
- **Kitab Tauhid**, by **Syaikh Muhammad bin 'Abdul Wahhab**, tahqiq **Dr. Daghsy bin Syabib al-'Ajmi** (Indonesian translation by Muhammad Yusuf Harun, M.A., Maktab Dakwah Unaizah; Arabic edition: Kementerian Wakaf Qatar): Complete 67 babs (Bab 1-67).
  - Sumber Arab: [Kitab at-Tauhid Tahqiq Dr. Daghsy al-'Ajmi (Archive.org)](https://archive.org/details/fp161116_202604)
  - Sumber Terjemahan: [Kitab Tauhid Terj. Muhammad Yusuf Harun, M.A. (PDF)](https://www.islamicbook.ws/indonesian/indonesian-06.pdf)

## Features

- **Offline-first static app**: Open `index.html` directly via `file://` in Edge or Chrome without any server or internet connection.
- **Mobile-first library flow**: Dedicated landing page (*Pilih Kitab*) with book covers, metadata, last-read resume banners, and bookmark manager persisted in `localStorage`, plus collapsible bab headings in multi-pasal kitabs.
- **Bilingual reader & presentation**: Clean white canvas, native sans-serif Indonesian text, `Noto Naskh Arabic` locally bundled with `U+FDFA` (`ﷺ`) honorific glyph routing, two-column open-book spread on wide screens, collapsible desktop sidebar, fullscreen mode (`F`), and keyboard navigation (`ArrowLeft` / `ArrowRight`, `PageUp` / `PageDown`, `Space`, `Ctrl+K` / `Cmd+K` jump search, `Esc` back).
- **Accessible reading themes**: Four WCAG AA-verified themes (`Putih`, `Hangat`, `Gelap`, `Kontras Tinggi`), custom color pickers, and independent Arabic and translation font-size sliders persisted in `localStorage`.

## Getting Started

To run locally without a build step, open `index.html` directly in your browser.

To prepare the static `dist/` directory and run tests:

```bash
npm run build
npm test
```

## Scripts

- `npm run build` (`node tools/prepare-static-site.mjs`): Copies static assets (`index.html`, `app.js`, `styles.css`, `data/`, `assets/`) into `dist/`.
- `npm test` (`node --test`): Runs 39 unit, build, translation integrity, multi-kitab metadata, UI typography, and WCAG contrast tests.
- `npm run build:data` (`node tools/build.mjs`): Rebuilds `data/content.js` from the local source HTML (`../01`) and verified PDF datasets (`data/verified/`).
- `npm run build:fawaid` (`node tools/build-fawaid.mjs`): Validates `data/fawaid/bab*.json` and regenerates `data/fawaid.js` and `data/library.js`.
- `npm run build:tauhid` (`node tools/build-tauhid.mjs`): Validates `data/tauhid/bab*.json` and regenerates `data/tauhid.js` and `data/library.js`.

## Deployment

### Cloudflare Workers

Static assets are served from `./dist` as configured in `wrangler.jsonc` (`name: "tadzkirah"`):

```bash
npm run build
npx wrangler deploy
```

### GitHub Pages

`.github/workflows/pages.yml` deploys the static site automatically on every push to `main`.

## License

This project is licensed under the [MIT License](LICENSE).

The bundled Arabic font (`assets/fonts/noto-naskh-arabic-variable.ttf`) is licensed under the SIL Open Font License; see `assets/fonts/noto-naskh-arabic-OFL.txt`.
