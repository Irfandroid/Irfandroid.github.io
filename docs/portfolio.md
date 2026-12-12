# Portfolio site

Live at the repo root when deployed. This document covers the build, not the resume.

## Stack

React 19, TypeScript, Tailwind CSS v4, Vite. No UI kit, no motion library, no runtime data fetching.

## Routes

| Path | Page |
| --- | --- |
| `/` | Hero, selected work, approach, playground, skills, experience, contact |
| `/work/:slug` | Case study with problem, build, result, and links |
| `/demos/motif-explorer` | React gallery demo |
| `/demos/components` | React component and answer-panel demo |
| `/demos/dataset-explorer/index.html` | Original static dataset explorer, copied from its MIT repo |
| `/cv` | CV with print styles |

## Decisions

- One accent color, one radius system (zero), one sans family. No decorative gradients.
- Theme is a class on `<html>`, set before first paint by a small script, then persisted in `localStorage`.
- Scroll reveals are CSS transitions driven by one `IntersectionObserver`. `prefers-reduced-motion` disables them.
- Routes are lazy-loaded. The home route does not ship the CV, demo, or case-study code.
- Fonts are two latin woff2 files, self-hosted and preloaded. No font CDN.
- The command menu is a combobox with arrow keys, Enter, Escape, and focus restore.
- The CV has `@media print` styles and is the only page with no site nav.

## Verification

```bash
npm run check   # no em/en dashes; every /img reference exists
npm run build   # tsc + vite
```

Measured on the production build, Lighthouse mobile preset, Edge headless, Dec 2026:

| Metric | Value |
| --- | --- |
| Performance | 99 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| LCP | 2.0 s |
| CLS | 0 |
| TBT | 70 ms |
| Main JS | 97.5 kB gzip |
| Total transfer | 789 KiB |

Also checked: 360 px viewport with no horizontal overflow, keyboard dialog and command menu, light and dark themes, print preview.

## Known limits

- No deployed URL yet. Source links appear once this repo is public.
- Case-study results are qualitative. There are no user or traffic numbers to claim.
- Open Graph uses the same text everywhere; no per-route metadata.
