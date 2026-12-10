# Build log

Built in one session on branch `demo-build` (2026-12-10).

1. Setup: repo, fonts (self-hosted Newsreader and Hanken Grotesk), tokens, base CSS, build script.
2. Imagery: four SVG scenes from a Python generator.
3. Components, partials, header and footer.
4. Nine pages and the apply and dashboard scripts.
5. QA: screenshots at 375, 768, 1280 and 1680 on all pages (no horizontal overflow, no console errors); 13 form and dashboard checks pass; skip link first in tab order; every page `noindex`; no banned words in source.

Fixes found in QA: screen-reader-only text inside table cells caused horizontal scroll at 375px; `hidden` attribute lost to button display rules (Back showed on step 1); low-contrast text on the dark tier card.

Not done: Lighthouse scores, a full keyboard-only walk of every page, a formal contrast audit, reduced-motion visual check, real photography.
