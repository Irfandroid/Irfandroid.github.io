# Motif Explorer

Live route: `/demos/motif-explorer`

## What it is

A gallery of songket motifs used in the thesis: 10 images generated with StyleGAN2-ADA and 8 photos from the dataset. The interface lets a visitor search, filter, and inspect a motif without leaving the portfolio.

## Data

`src/data/motifs.ts` is a static list. Generated files live in `public/motif/gen`, dataset photos in `public/motif/real`. Titles are the seed and the interpolation value (psi), so the generated variants stay distinguishable.

## Behavior

- Search matches title and meta.
- Filters: all, synthetic, photos.
- Count is live and announced with `aria-live`.
- Opening a card shows a dialog. Left and right arrows move, Escape closes, Tab cycles inside, focus returns to the card that opened it.
- Empty results keep a reset action.

## Accessibility

- Each card is a button with an explicit name that includes the kind.
- Focus is visible, the dialog is modal, body scroll is locked, and the close button is focused on open.
- The lightbox uses a fixed dark surface in both themes.

## Verification

- 18 items render, filters and search change the count.
- Keyboard: open, arrow through, Escape, focus restored.
- Mobile 360 px: no horizontal overflow, image fits, controls stay usable.

## Limits

- Images are 512 px for generated samples, so the lightbox upscales slightly.
- No caption or provenance metadata per generated file beyond seed and psi.
