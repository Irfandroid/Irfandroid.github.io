# Portfolio: Muhamad Irfan Afriyansyah

Front-end developer portfolio: six case studies, six live demos, a command menu, and a print-ready CV.

## Run

```bash
npm install
npm run dev      # local
npm run build    # typecheck + production build
npm run check    # no em dashes, all /img references exist
npm run test:palette  # palette math and contrast checks
npm run preview  # serve the build
```

## Routes

| Path | Content |
| --- | --- |
| `/` | Hero, selected work, approach, playground, skills, experience, contact |
| `/work/:slug` | Case study: problem, build, result, links |
| `/work/ai-lab` | Twelve-project AI lab: metrics, frameworks, test evidence |
| `/demos/motif-explorer` | 18 songket motifs with search, filters, keyboard dialog |
| `/demos/components` | Buttons, field, switch, segmented control, streaming answer panel |
| `/demos/tint` | Seed-to-token palette lab with contrast checks |
| `/demos/loom` | Concept storefront with a persistent cart |
| `/demos/brief` | Four-step project brief with validation and draft recovery |
| `/demos/circle/` | Local-first social feed with likes, comments, and follows |
| `/demos/kios/` | Storefront with cart and three-step checkout |
| `/demos/reel/` | Film catalogue with watchlist and detail dialog |
| `/demos/relay/` | Messaging demo synced across tabs with BroadcastChannel |
| `/demos/slate/` | Markdown notes with preview and .md export |
| `/demos/dataset-explorer/index.html` | Original static CSV/TSV explorer |
| `/cv` | CV with print styles and a direct PDF download |

## Project docs

- [Portfolio architecture](docs/portfolio.md)
- [Tint](docs/tint.md)
- [Loom](docs/loom.md)
- [Brief](docs/brief.md)
- [React app studies](docs/app-studies.md)
- [Motif Explorer](docs/motif-explorer.md)
- [Component Lab](docs/component-lab.md)
- [Dataset Explorer](docs/dataset-explorer.md)

## Evidence

- Lighthouse mobile on the live site, December 2026: 100 performance, 100 accessibility, 100 best practices, 100 SEO. LCP 1.4 s, CLS 0, TBT 80 ms.
- Main app bundle: 105.1 kB gzip. Routes are lazy-loaded. Total transfer: 718 KiB.
- No motion library. Scroll reveals are CSS transitions and respect `prefers-reduced-motion`.
- Dataset Explorer is the original MIT project from [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis), copied into `public/demos/dataset-explorer`. Its sample data is synthetic.
- AI Portfolio Lab: 40 passing tests, 1 skipped outside the CrewAI environment. Agent tests run against a local OpenAI-compatible server, so no API key is required. Repo: [Irfandroid/ai-portfolio-lab](https://github.com/Irfandroid/ai-portfolio-lab).
- Motif Explorer uses the thesis dataset: 10 GAN outputs and 8 photos.
- The CV page prints to A4 with `@media print`.

## Source links

- This site: [Irfandroid/Irfandroid.github.io](https://github.com/Irfandroid/Irfandroid.github.io)
- Tint: [Irfandroid/tint](https://github.com/Irfandroid/tint)
- Loom: [Irfandroid/loom](https://github.com/Irfandroid/loom)
- Brief: [Irfandroid/brief](https://github.com/Irfandroid/brief)
- Circle: [Irfandroid/circle](https://github.com/Irfandroid/circle)
- Kios: [Irfandroid/kios](https://github.com/Irfandroid/kios)
- Reel: [Irfandroid/reel](https://github.com/Irfandroid/reel)
- Relay: [Irfandroid/relay](https://github.com/Irfandroid/relay)
- Slate: [Irfandroid/slate](https://github.com/Irfandroid/slate)
- Motif Explorer: [Irfandroid/motif-explorer](https://github.com/Irfandroid/motif-explorer)
- Component Lab: [Irfandroid/component-lab](https://github.com/Irfandroid/component-lab)
- Dataset Explorer: [Irfandroid/dataset-analis](https://github.com/Irfandroid/dataset-analis)
- Songket GAN: [Irfandroid/songketgan](https://github.com/Irfandroid/songketgan)
- AI Portfolio Lab: [Irfandroid/ai-portfolio-lab](https://github.com/Irfandroid/ai-portfolio-lab)

Live site: [https://irfandroid.github.io](https://irfandroid.github.io)

## CV PDF

`public/cv/muhamad-irfan-afriyansyah-cv.pdf` is generated from `/cv` with Edge headless print after a production preview is running. Project links are absolute (`profile.portfolio` + route), so the PDF always points at the public site:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="public\cv\muhamad-irfan-afriyansyah-cv.pdf" "http://localhost:4173/cv"
```

The screen keeps the two-column layout. Print CSS switches to one column in Arial with a centered header, uppercase underlined section headings, and no rules or icons, so ATS parsers read it cleanly. The page is A4 and two pages.

## Deploy

The live site is served from the `gh-pages` branch of the same repository.

```bash
npm run build:pages
```

Then publish `dist` to the `gh-pages` branch. `build:pages` writes `404.html` so deep routes render the app on GitHub Pages, and `.nojekyll` so the assets folder is served.

`vercel.json` is included for a host with real SPA rewrites. The dataset explorer is a static subfolder at `public/demos/dataset-explorer/index.html`.

## Images

- `hero-keyboard`: CC0 photography via Openverse.
- `work-loom`, `case-loom`: screenshots of the Loom storefront and cart.
- `work-brief`, `case-brief`: screenshots of the Brief form.
- `work-motif`, `case-motif`, `work-komponen`, `case-components`: screenshots of this site.
- `case-tint`: screenshot of the Tint tool with the Clay seed.
- `work-dataset`, `case-dataset`: screenshots of the dataset explorer.
- Fonts: Geist and Geist Mono, SIL OFL, self-hosted in `public/fonts`.
