# Hadith Jump Search Design

## Goal

Allow the operator to find and open a hadith by its number from the book view without disturbing the CodePen-inspired reading layout.

## Entry Point

A small search icon sits beside the existing settings utility in the upper-right corner. Clicking it, or pressing `Ctrl+K` / `Cmd+K`, opens a compact search panel. The panel receives focus immediately.

## Search Behavior

The operator enters digits only. While typing, the panel shows matching hadith numbers and their kitab titles. An exact number is the first result. Pressing `Enter` opens the exact result when it exists; otherwise it opens the first matching result. Clicking a result has the same behavior.

The lookup is built once from `AL_LULU_DATA.chapters`, retaining each hadith's chapter and entry indexes. It searches hadith entries only; section records are excluded. A missing number produces a short inline message and leaves the current hadith unchanged.

## Navigation Outcome

Selecting a result calls the existing chapter-opening path with the stored chapter and entry indexes. This preserves state persistence and the existing book rendering behavior. The search panel closes and the document scrolls to the top after navigation.

## Keyboard And Accessibility

- `Ctrl+K` or `Cmd+K`: open and focus the field.
- `Enter`: open the exact match, otherwise the first listed match.
- `Escape`: close the panel and return focus to the search trigger.
- Results are semantic buttons in a labelled live list. The current hadith number and kitab title are exposed in each accessible name.

## Visual Constraints

The search panel is a small dark utility surface outside the white book. It is anchored to the upper-right utility controls and does not resize, cover, or alter the book's open-page geometry. On narrow screens it fits the viewport with consistent side margins.

## Verification

1. Search `299`, press Enter, and confirm Hadis 299 opens.
2. Search a prefix such as `30` and confirm results include matching hadith numbers from multiple kitab.
3. Search an absent number and confirm the current reading page does not change.
4. Confirm a selected result closes the panel, scrolls to the top, and persists after refresh.
5. Confirm keyboard open, Enter, Escape, desktop layout, and mobile layout work.
