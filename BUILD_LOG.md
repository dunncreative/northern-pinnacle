# Build log

Built in one session on branch `demo-build` (2026-12-10).

1. Setup: repo, fonts (self-hosted Newsreader and Hanken Grotesk), tokens, base CSS, build script.
2. Imagery: four SVG scenes from a Python generator.
3. Components, partials, header and footer.
4. Nine pages and the apply and dashboard scripts.
5. QA: screenshots at 375, 768, 1280 and 1680 on all pages (no horizontal overflow, no console errors); 13 form and dashboard checks pass; skip link first in tab order; every page `noindex`; no banned words in source.

Fixes found in QA: screen-reader-only text inside table cells caused horizontal scroll at 375px; `hidden` attribute lost to button display rules (Back showed on step 1); low-contrast text on the dark tier card.

Not done: Lighthouse scores, a full keyboard-only walk of every page, a formal contrast audit, reduced-motion visual check, real photography.

## v3 (2026-12-11, branch demo-v3)

Built in one session from docs/briefs/demo-v3-brief.md. Shipped: Phase 0 copy fixes and footer; `js/site-data.js` as single data source; three tier pages and an add-ons page from one template (`src/templates/`); sub-nav; tier-aware Apply (summary card, new fields), booking link seam, consultation form, thank-you page; roster/cohort modes; compact Find your fit; sample report page and interactive excerpt; FAQ and Contact pages; Terms block; mobile sticky bar. `tools/test-flows.py` rewritten: all checks pass. Screenshots at 375 and 1280: no overflow, no console errors.

Not done: Lighthouse scores, keyboard-only walk and contrast audit of every page, 768 and 1680 screenshots, mobile compare tabs (table still scrolls), SVG map on Areas, How it works timeline, About and Areas upgrades, dashboard funnel stages for tier views and consultations, brand concepts page. Apply opens at step 1 with a tier summary card instead of step 3, so required contact fields are not skipped.

## v4 content pass (Dec 13)

From the "demo site content review" doc: every Revise and Add now row. New hero "Yours to enjoy. Ours to care for."; "Your home, not your second job" problem section; Reports headed "Looked after, and written down"; founding roster wording (no empty count); tier "Suits" lines; base-pricing and custom-quote notes; Living there year-round block; Terms drafted from Adam's site and the call; add-on descriptions; How it works to five steps plus Ahead of problems and Contractors, handled; sample report with storm section, contractor log and vanity-leak note; About why-it-exists and merged values; Areas three scopes; new FAQs; Apply add-ons, home types, updates opt-in; Thank-you fourth step; footer tagline.
