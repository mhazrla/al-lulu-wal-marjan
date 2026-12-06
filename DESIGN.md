---
name: Al-Lu'lu' wal Marjan
description: Offline bilingual hadith reader with a clean minimalist mobile reading experience and projector presentation shell.
colors:
  ground: "#ffffff"
  surface: "#ffffff"
  ink: "#111827"
  accent: "#0f766e"
typography:
  interface: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Honorific Arabic, Noto Naskh Arabic, sans-serif"
  arabic: "Noto Naskh Arabic, Tahoma, serif"
---

# Design system

## Direction

The catalogue and reader share one clean, calm application shell inspired by modern bilingual reading apps. On phones, the entire page sits on a single pure white canvas (`#ffffff`, with `#111827` text and restrained `#0f766e` accents) with zero tinted boxes or decorative dividers so Arabic and Indonesian text breathe naturally. Indonesian UI and reading text uses clean native sans-serif (`-apple-system`, `Segoe UI`, `Roboto`), paired with locally bundled `Noto Naskh Arabic` (`assets/fonts/noto-naskh-arabic-variable.ttf`) at generous line height (`2.1` on mobile, `1.95` on desktop) and `Honorific Arabic` (`U+FDFA`, `U+FDFB`, `size-adjust: 120%`) so `ﷺ` renders reliably offline across all phones.

Dials: ENERGY 1 / RHYTHM 1 / MOTION 1.

## Shell and navigation

At desktop width (`>= 1081px`), a collapsible `232px` sidebar carries the brand header, Perpustakaan, Cari hadis, and Pengaturan. On mobile (`<= 760px`), the catalogue uses a single 3-item bottom bar (`Kitab`, `Cari`, `Tampilan`), while the reader uses a compact `52px` top bar (Back, title, search, settings, plus hairline progress) paired with a flat bottom reading dock (`Sebelumnya`, center `Hadis N` quick jump, `Berikutnya`).

## Catalogue

The catalogue displays the Arabic title, a single-line collection summary (`56` kitab, `1.906` hadis), a soft clearable search input (`16px` input size to avoid iOS zoom), and hairline-separated numbered rows (`01` to `56`).

## Reader

On mobile (`<= 760px`), the reader presents one continuous surface: Arabic matan first, followed by a single clean hairline and Indonesian translation (`max-width: 65ch`, quiet muted `(HR. ...)` citation and WhatsApp report link). Portrait tablets (`761px` to `899px`) center the single column at `720px`; wide tablets and desktops (`>= 900px`) open into the two-column open-book spread (Indonesian left, Arabic right).

## Settings and themes

Hadith number search and reading settings open as scrim-backed bottom sheets on phones and floating panels on desktop. Settings prioritize independent Arabic and translation size sliders alongside four WCAG AA/AAA-verified reading themes (`Putih`, `Hangat`, `Gelap`, `Kontras Tinggi`), an optional custom-color drawer, and a transition toggle.
