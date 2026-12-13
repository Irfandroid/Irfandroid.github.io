# React app studies

Five standalone apps built from the categories in freeCodeCamp's "5 React Projects You Need In Your Portfolio": social, e-commerce, entertainment, messaging, and productivity.

Source: https://www.freecodecamp.org/news/5-react-projects-you-need-in-your-portfolio/

Each app is a separate repo, built with Vite and React 19, and served as a static demo from `/demos/<name>/`. All are local-first: no accounts, no backend, no network calls.

| App | Route | Repo | Core behavior |
| --- | --- | --- | --- |
| Circle | `/demos/circle/` | [Irfandroid/circle](https://github.com/Irfandroid/circle) | Feed, composer, likes, comments, follow rail, filters |
| Kios | `/demos/kios/` | [Irfandroid/kios](https://github.com/Irfandroid/kios) | Catalogue, cart, three-step checkout with validation |
| Reel | `/demos/reel/` | [Irfandroid/reel](https://github.com/Irfandroid/reel) | Film catalogue, search, genres, watchlist, detail dialog |
| Relay | `/demos/relay/` | [Irfandroid/relay](https://github.com/Irfandroid/relay) | Conversations, unread counts, cross-tab BroadcastChannel sync |
| Slate | `/demos/slate/` | [Irfandroid/slate](https://github.com/Irfandroid/slate) | Markdown notes, search, live preview, `.md` export |

## Visual direction

- Circle: warm paper, coral accent, editorial feed with a right rail.
- Kios: near-black gallery, bone type, amber accent.
- Reel: cinema dark, cream type, red accent, CSS poster art.
- Relay: graphite and blue, two-pane messenger.
- Slate: bone paper, ink, ochre, serif preview.

## Limits

- All data is sample data written for the demos.
- localStorage holds the state; clearing site data resets the app.
- Kios does not take payment or ship anything.
- Relay needs two tabs in the same browser to show the cross-tab sync.
- Reel film metadata is hand-written, not licensed from a ratings database.
- Slate's markdown scope excludes tables, ordered and nested lists, images, and raw HTML.

## Verification

- Every app builds with `npm run build`.
- Routes return 200 and render at 390px without horizontal overflow.
- Kios checkout was walked end to end; the cart clears and the order ID appears.
- Relay messages sent in one tab appear in another.
- Reel's dialog closes on Escape and returns focus to the opening card.
- Slate notes persist and the preview renders the supported markdown subset.
