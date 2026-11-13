---
name: Al-Lu'lu' wal Marjan
description: Offline bilingual hadith reader with a mobile-first application shell.
colors:
  ground: "#f5f7f8"
  surface: "#fdfefe"
  ink: "#1a2a30"
  accent: "#24636a"
typography:
  interface: "Crimson Text, Georgia, serif"
  arabic: "Noto Naskh Arabic, Tahoma, serif"
---

# Design system

## Direction

The catalogue and reader share one quiet application shell. Teal from the original presentation palette marks a few controls; pale tints separate reading areas. The interface stays small so the hadith remains the dominant content. Crimson Text is bundled for offline use: its book typography connects the catalogue to the printed collection. Bold names and controls establish hierarchy; regular-weight translations and generous leading support sustained reading. Arabic uses locally bundled Noto Naskh Arabic at weight 500, with larger text and 1.9 line height to give dots and vowel marks breathing room. Its independent size controls remain available.

Typography refinement: ENERGY 1 / RHYTHM 1 / MOTION 1. The catalogue header names Al-Lu’lu’ wal Marjan directly, followed by collection totals and search. Credit and translation reporting belong in the existing footer and reader contact section.

## Shell and navigation

At desktop width, a 230px labelled sidebar carries the product name, catalogue, hadith search, and settings. The top bar can collapse and reopen the sidebar; its state is saved, and the main content expands into the available width when the sidebar is closed. Below 1081px the sidebar folds away. At 760px and below, a fixed bottom bar supplies catalogue, search, and settings. In the reader, larger previous and next buttons sit in a separate strip above that bar. The bottom bar hides while scrolling down, and the reading controls move to the screen edge so they remain easy to reach.

## Catalogue

The catalogue presents the collection totals, a live kitab search, and a simple list of all 56 kitab. A list row shows its full title and hadith count. Filtering changes the list immediately and displays the existing empty state when no title matches.

## Reader

One complete hadith fills a reading surface. On desktop, the Indonesian translation remains on the left and Arabic on the right. On narrow screens the Arabic comes first, followed by the Indonesian translation, in a single document that scrolls vertically. Neither passage is truncated or divided into smaller slides. The current kitab and hadith number stay visible near the top of the reader.

Long translations in Kitab Mushala break at sentence boundaries into readable paragraphs. The source citation forms its own paragraph, with one blank line of space between paragraphs. The stored wording stays intact apart from documented source errata.

The Arabic and translation have separate size settings. The large desktop type supports projection; the phone uses smaller type with generous line spacing. The page transition setting controls a short horizontal change between hadis. Reduced-motion preference disables the transition.

## Settings and behavior

Hadith number search and settings open as floating panels on desktop and bottom sheets on phones. The existing presets, custom colours, independent text sizes, fullscreen control, keyboard shortcuts, direct chapter URL, and saved reading position remain available. Theme colours are applied to the shell as well as the reader while keeping the reading text legible.
