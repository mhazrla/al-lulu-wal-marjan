# Al-Lu'lu' wal Marjan

Offline bilingual (Arabic and Indonesian) web reader and presentation app for the *Al-Lu'lu' wal Marjan* (*Muttafaqun 'Alaih*, Sahih al-Bukhari and Sahih Muslim) hadith collection, containing 56 books and 1,906 hadiths.

Live site: [alluluwalmarjan.mhazrla.workers.dev](https://alluluwalmarjan.mhazrla.workers.dev)

## Features

- **Offline-first static app**: Open `index.html` directly via `file://` in Edge or Chrome without any server or internet connection.
- **Mobile-first reading view**: Clean white canvas, native sans-serif Indonesian text, `Noto Naskh Arabic` locally bundled with `U+FDFA` (`ﷺ`) honorific glyph routing, and a compact bottom reading dock with quick hadith number jump.
- **Desktop & projector presentation**: Two-column open-book spread (Indonesian on the left, Arabic on the right), collapsible sidebar, fullscreen mode (`F`), and keyboard navigation (`ArrowLeft` / `ArrowRight`, `PageUp` / `PageDown`, `Space`, `Ctrl+K` / `Cmd+K` to jump by hadith number, `Esc` to return to the catalog).
- **Accessible reading themes**: Four WCAG AA-verified themes (`Putih`, `Hangat`, `Gelap`, `Kontras Tinggi`), custom color pickers, and independent Arabic and translation font-size sliders persisted in `localStorage`.

## Getting Started

To run locally without a build step, open `index.html` directly in your browser.

To prepare the static `dist/` directory and run tests:

```bash
npm run build
npm test
```

## Scripts

- `npm run build` (`node tools/prepare-static-site.mjs`): Copies static assets (`index.html`, `app.js`, `styles.css`, `data/content.js`, `assets/`) into `dist/`.
- `npm test` (`node --test`): Runs 33 unit, build, translation integrity, UI typography, and WCAG contrast tests.
- `npm run build:data` (`node tools/build.mjs`): Rebuilds `data/content.js` from the local source HTML (`../01`) and verified PDF datasets (`data/verified/`).

## Deployment

### Cloudflare Workers

Static assets are served from `./dist` as configured in `wrangler.jsonc` (`name: "alluluwalmarjan"`):

```bash
npm run build
npx wrangler deploy
```

### GitHub Pages

`.github/workflows/pages.yml` deploys the static site automatically on every push to `main`.

## License

This project is licensed under the [MIT License](LICENSE).

The bundled Arabic font (`assets/fonts/noto-naskh-arabic-variable.ttf`) is licensed under the SIL Open Font License; see `assets/fonts/noto-naskh-arabic-OFL.txt`.
