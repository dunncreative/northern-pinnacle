# Northern Pinnacle: private demo site

A private head-start build for Northern Pinnacle Property Services. Plain HTML, CSS and vanilla JS. Not for sharing with the client. Every page is `noindex`, there are no analytics, and `robots.txt` disallows everything.

## Run it
```
node build.mjs        # writes dist/
npx serve dist        # or any static server
```
No dependencies. `build.mjs` expands `<!--include:name-->` partials from `src/partials/`, renders config-driven blocks (tiers, compare table, add-ons, roster dots) from `js/config.js`, and fills `{{vars}}`.

## Netlify (separate project)
Build command `node build.mjs`, publish directory `dist`. `netlify.toml` already says so and adds a `noindex` header. Point it at `demo-build` or merge to `main` first.

## Switches (`js/config.js`)
- `showPrices`: show or hide every price (Adam hasn't decided).
- `roster.total` / `roster.taken`: drives the dots, counts and the waitlist state. Only ever show the real state.
- `responseTime`, `contactEmail`, `contactPhone`: bracketed placeholders until confirmed.

## Pages
index, membership, how-it-works, areas, about, apply, dashboard, privacy, 404. Page metadata is a comment at the top of each `src/*.html`.

## Apply and dashboard
Apply is five steps, saves progress in `localStorage` (`np-draft`) and stores submissions in `np-applications`. `submitApplication()` in `js/apply.js` is the seam for a real backend. `?state=full` shows the waitlist state. The dashboard mixes labelled sample data with real submissions from this browser.

## Port to Astro later
Partials become components, `config.js` becomes `src/data/config.ts`, `submitApplication()` becomes a Netlify Function (`netlify/functions/apply.ts`).

## Tests
`python3 tools/shots.py 375,768,1280,1680` screenshots every page to /tmp/shots. `python3 tools/test-flows.py` checks the form and dashboard. Both need Playwright for Python.

See `CONFIRM.md`, `IMAGERY.md`, `BUILD_LOG.md`.
