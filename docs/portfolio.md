# Portfolio site

Live at [https://irfandroid.github.io](https://irfandroid.github.io). This document covers the build, not the resume.

## Stack

React 19, TypeScript, Tailwind CSS v4, Vite. No UI kit, no motion library, no runtime data fetching.

## Routes

| Path | Page |
| --- | --- |
| `/` | Hero, selected work, approach, playground, skills, experience, contact |
| `/work/:slug` | Case study with problem, build, result, and links |
| `/demos/motif-explorer` | React gallery demo |
| `/demos/components` | React component and answer-panel demo |
| `/demos/tint` | React palette lab |
| `/demos/loom` | Standalone concept storefront with a cart |
| `/demos/brief` | Standalone four-step brief form |
| `/demos/dataset-explorer/index.html` | Original static dataset explorer, copied from its MIT repo |
| `/cv` | CV with print styles |

## Decisions

- One accent color, one radius system (zero), one sans family. No decorative gradients.
- Tech marks are monochrome Simple Icons paths. The stack strip carries a single label, not labels under every logo.
- One featured color block on the home page. Its background comes from the project's own palette; the rest of the page stays neutral.
- Theme is a class on `<html>`, set before first paint by a small script, then persisted in `localStorage`.
- Scroll reveals are CSS transitions driven by one `IntersectionObserver`. `prefers-reduced-motion` disables them.
- Routes are lazy-loaded. The home route does not ship the CV, demo, or case-study code.
- Fonts are two latin woff2 files, self-hosted and preloaded. No font CDN.
- The command menu is a combobox with arrow keys, Enter, Escape, and focus restore.
- The CV has `@media print` styles and is the only page with no site nav. Print switches the two-column screen layout to a single A4 column in Arial with a centered header and uppercase underlined section headings so ATS parsers read it in order.

## Verification

```bash
npm run check   # no em/en dashes; every /img reference exists
npm run build   # tsc + vite
npm run test:palette  # palette contrast
```

Measured on the live site, Lighthouse mobile preset, Edge headless, Dec 2026:

| Metric | Value |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| LCP | 1.4 s |
| CLS | 0 |
| TBT | 80 ms |
| Main JS | 105.1 kB gzip |
| Total transfer | 718 KiB |

Performance on a shared laptop is noisy: two runs during heavy background load scored 64 and 76 with a multi-second unattributed long task, then a clean run scored 100. The clean run is reported here.

Also checked: 360 px viewport with no horizontal overflow, keyboard dialog and command menu, light and dark themes, print preview.

## Known limits

- GitHub Pages has no rewrites, so `build-pages.mjs` writes an `index.html` entry for each SPA route. Direct links return 200, with a trailing-slash redirect on the canonical path.
- None of the case studies has user or traffic numbers. Results are technical, not commercial.
- Open Graph uses the same text everywhere; no per-route metadata.
