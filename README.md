# Portfolio: Muhamad Irfan Afriyansyah

Front-end developer portfolio: four case studies, three live demos, a command menu, and a print-ready CV.

## Run

```bash
npm install
npm run dev      # local
npm run build    # typecheck + production build
npm run check    # no em dashes, all /img references exist
npm run preview  # serve the build
```

## Routes

| Path | Content |
| --- | --- |
| `/` | Hero, selected work, approach, playground, skills, experience, contact |
| `/work/:slug` | Case study: problem, build, result, links |
| `/demos/motif-explorer` | 18 songket motifs with search, filters, keyboard dialog |
| `/demos/components` | Buttons, field, switch, segmented control, streaming answer panel |
| `/demos/dataset-explorer/index.html` | Original static CSV/TSV explorer |
| `/cv` | CV with print styles and a direct PDF download |

## Project docs

- [Portfolio architecture](docs/portfolio.md)
- [Motif Explorer](docs/motif-explorer.md)
- [Component Lab](docs/component-lab.md)
- [Dataset Explorer](docs/dataset-explorer.md)

## Evidence

- Lighthouse mobile, production build, December 2026: 98 performance, 100 accessibility, 100 best practices, 100 SEO. LCP 2.0 s, CLS 0, TBT 120 ms.
- Main app bundle: 102.7 kB gzip. Routes are lazy-loaded.
- No motion library. Scroll reveals are CSS transitions and respect `prefers-reduced-motion`.
- Dataset Explorer is the original MIT project from [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis), copied into `public/demos/dataset-explorer`. Its sample data is synthetic.
- Motif Explorer uses the thesis dataset: 10 GAN outputs and 8 photos.
- The CV page prints to A4 with `@media print`.

## Source links

- This site: [Irfandroid/Irfandroid.github.io](https://github.com/Irfandroid/Irfandroid.github.io)
- Dataset Explorer: [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis)
- Songket GAN: [Irfandroid/songketgan](https://github.com/Irfandroid/songketgan)

Live site: [https://irfandroid.github.io](https://irfandroid.github.io)

## CV PDF

`public/cv/muhamad-irfan-afriyansyah-cv.pdf` is generated from `/cv` with Edge headless print, after a production preview is running:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="public\cv\muhamad-irfan-afriyansyah-cv.pdf" "http://localhost:4173/cv"
```

Regenerate it after CV content changes. The page is A4, two pages, and the toolbar is hidden by print CSS.

## Deploy

The live site is served from the `gh-pages` branch of the same repository.

```bash
npm run build:pages
```

Then publish `dist` to the `gh-pages` branch. `build:pages` writes `404.html` so deep routes render the app on GitHub Pages, and `.nojekyll` so the assets folder is served.

`vercel.json` is included for a host with real SPA rewrites. The dataset explorer is a static subfolder at `public/demos/dataset-explorer/index.html`.

## Images

- `hero-keyboard` and `work-portfolio`: CC0 photography via Openverse.
- `work-motif`, `case-motif`, `work-komponen`, `case-components`: screenshots of this site.
- `work-dataset`, `case-dataset`: screenshots of the dataset explorer.
- Fonts: Geist and Geist Mono, SIL OFL, self-hosted in `public/fonts`.
