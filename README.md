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
| `/cv` | CV with print styles. Use Print / Save PDF |

## Project docs

- [Portfolio architecture](docs/portfolio.md)
- [Motif Explorer](docs/motif-explorer.md)
- [Component Lab](docs/component-lab.md)
- [Dataset Explorer](docs/dataset-explorer.md)

## Evidence

- Lighthouse mobile, production build, December 2026: 99 performance, 100 accessibility, 100 best practices, 100 SEO. LCP 2.0 s, CLS 0, TBT 70 ms.
- Main app bundle: 97.5 kB gzip. Routes are lazy-loaded.
- No motion library. Scroll reveals are CSS transitions and respect `prefers-reduced-motion`.
- Dataset Explorer is the original MIT project from [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis), copied into `public/demos/dataset-explorer`. Its sample data is synthetic.
- Motif Explorer uses the thesis dataset: 10 GAN outputs and 8 photos.
- The CV page prints to A4 with `@media print`.

## Source links

- This site: [Irfandroid/Irfandroid.github.io](https://github.com/Irfandroid/Irfandroid.github.io)
- Dataset Explorer: [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis)
- Songket GAN: [Irfandroid/songketgan](https://github.com/Irfandroid/songketgan)

Live site: [https://irfandroid.github.io](https://irfandroid.github.io)

## Images

- `hero-keyboard` and `work-portfolio`: CC0 photography via Openverse.
- `work-motif`, `case-motif`, `work-komponen`, `case-components`: screenshots of this site.
- `work-dataset`, `case-dataset`: screenshots of the dataset explorer.
- Fonts: Geist and Geist Mono, SIL OFL, self-hosted in `public/fonts`.

## Deploy

Static single-page app with a rewrite to `index.html`. `vercel.json` is included. The dataset explorer is a static subfolder and must be served from `public/demos/dataset-explorer/index.html`.
