# Northern Pinnacle: demo site v3 brief for Claude Code

Dec 11, 2026 · @Chris Dunn · supersedes the Dec 10 v2 brief (never run)

## 0. What changed from v2, and why

v2 was written before the call with Adam. v3 keeps its structure (data file, tier pages, tier-aware calls to action) and changes what the call and a review of the live demo showed.

| # | Change | Why |
| --- | --- | --- |
| 1 | New Phase 0: fix copy on the live demo that goes beyond what Adam has confirmed, and the footer copyright line | The demo states things nobody has confirmed (members who don't exist yet, "same faces", "groceries in") and implies a registered company. Adam has no legal entity. |
| 2 | Consultation goes to Adam's booking link first, with a local form as the fallback | On the call Adam described a consultation booked from each tier page on his own calendar (Google Calendar and Meet). The plan page promised the same. |
| 3 | Apply form gains the fields the plan page told Adam it would ask | Plan page lists months away, who checks on the home now, recent problems and outbuildings. The demo form has none of these. |
| 4 | Roster has two modes: `roster` and `cohort` | Adam floated a founding cohort: applications reviewed in order, service starts once the first two to four members are confirmed. It is his option, not a decision, so the site must show either. |
| 5 | Terms block now carries the billing facts from the call, as placeholders | Monthly billing preferred, a minimum commitment, annual prepay with one free month. Lengths and terms are unconfirmed. |
| 6 | Header dropdown replaced by a tier sub-nav on tier pages | Three links don't justify a hover menu. It is the riskiest accessibility item in v2 and adds nothing a sub-nav doesn't. |
| 7 | Sticky mobile bar only appears after the hero button scrolls out of view | v2 showed two primary buttons in one viewport, breaking its own rule. |
| 8 | Lighthouse runs on a temporary indexable build | A `noindex` site cannot score 95+ on the SEO category. The real build stays `noindex`. |
| 9 | "Find your fit" is smaller, rule-based and transparent, and is the first thing cut if time runs short | Three tiers don't need a large chooser. Rules come only from confirmed facts (size limits, visit cadence, what each tier includes). |
| 10 | Dashboard stays internal and is explicitly a Phase 2 prototype | The proposal puts the lead list and dashboard in Phase 2. Remove the dashboard link from the confirmation page too. |
| 11 | Drone items get a confirm note | Paid drone work needs an FAA Part 107 certificate and Adam hasn't said who holds one. Keep the tier text from his site, but never say certified, and log it. |
| 12 | Optional stretch: a private brand concepts page | Adam said the look is too formal and wants a fresh, simple mark. Phase 1 of the real engagement opens with a few logo concepts. This is a head start. |
| 13 | Two checkpoints: draft PR opens after Phase 3, not at the end | Chris can review a Deploy Preview of the core offer before the rest is built. |
| 14 | Timeline language: about four weeks, not 3 to 5 | Matches the proposal. |

## 1. Purpose and ground rules

Turn the live demo (northernpinnacle.netlify.app, repo dunncreative/northern-pinnacle, `main`) into a complete offer site: a home page that sells, one dedicated page per membership tier with price and detail, and a conversion path that always knows which tier the visitor is considering.

**This is still Chris's private head start for Adam Klinkner's Northern Pinnacle Property Services.** Adam has not seen the demo. It sets a brand direction (type, voice, palette, structure) and tests how fast a Brand + Web sprint of about four weeks can be delivered. Nothing on it may suggest it is a live business.

**Context from the Dec 11 call (all from Chris's private notes, none of it public)**

- Adam is not a registered entity yet. He owns the domain and has about six months of planning, including 100+ pages of checklists and forms.
- He wants "proof of concept", never "test". Ten places, then a waitlist. A consultation booked from each tier page, then an advanced intake form, then an agreement signed online.
- Billing: monthly preferred, with a minimum commitment so no one signs up for three summer months. Annual prepay earns one free month. Lengths and terms are unconfirmed.
- Target client: owners of luxury homes, year-round or away for a while. Launch area is most likely the Twin Cities metro plus northern lake country; towns are unconfirmed.
- The current look is too formal. He wants it simpler and fresher.

**Goals for v3**

1. Every tier has its own page with price, inclusions, who it suits, what a month looks like, and a tier-aware call to action.
2. A visitor can choose a tier in under a minute and get from Home to a submitted application in under two.
3. One conversion system: Apply is primary, Book a consultation is secondary, the sample report is the proof.
4. Everything is driven from one data file so Adam's real facts drop in without touching markup.
5. Still plain HTML, CSS and vanilla JS. Still `noindex`. Still ports cleanly to Astro.

**Ground rules**

- Start from the latest `main`. Run `grep -n "8888" CONFIRM.md`. If it matches, PR #3 hasn't been merged yet: stop and tell Chris, because that PR carries the CONFIRM.md corrections.
- Work on branch `demo-v3` and open a draft PR (after Phase 3, then keep pushing to it). Never commit to `main`, never force-push, never delete files or branches. Chris merges.
- Keep the v1 design language: Spruce, Bone, Stone, Lake, Brass; Newsreader display with italic accent; Hanken Grotesk text; 2px radius, hairlines, no pills. Read `css/tokens.css` first and reuse it.
- Never invent facts. Anything Adam hasn't confirmed is a bracketed placeholder or a "To confirm" note, and has a line in `CONFIRM.md`.
- Commit at each phase with the attribution trailers from the session reminder. Keep `BUILD_LOG.md` current with per-phase notes and actual timings, including what broke and what was fixed.

## 2. Where the site is now and what changes

v1 has nine pages built from partials by `build.mjs`, with tier data in `js/config.js`. It works, but tiers appear only as cards and a compare table, every call to action goes to one generic Apply form, and the offer arrives late on Home.

| Area | v1 today | v3 change |
| --- | --- | --- |
| Tiers | Three cards on Home and Membership, one compare table | A page per tier, generated from data |
| Pricing | `showPrices` switch, "$X a month" | Same switch, plus per-tier price block, inclusions, add-ons per tier |
| Calls to action | One "Apply for a place" everywhere | Tier-aware: `apply.html?tier=elite` preselects; secondary "Book a consultation"; sample report as proof |
| Consultation | None | Opens Adam's booking link when configured, otherwise a short local form |
| Choosing a tier | Visitor compares a table | A small "Find your fit" rule-based chooser |
| Roster | "X of Y places open" | Same, plus a cohort mode |
| Apply form | Five steps, no tier carry-through | Opens at the tier step when a tier is given, with new fields from the plan page |
| Home | Offer starts about halfway down | Reordered around the decision |
| Proof | Small report card | Full sample report page and an interactive excerpt |
| Data | `config.js` | One `site-data.js` used by build and browser |

**Keep:** the design system, the partials approach, the Apply and dashboard logic, SVG placeholder imagery, the QA scripts in `tools/`.

**Do not add:** frameworks, analytics, third-party scripts or embeds, real form submission, or any claim Adam hasn't confirmed.

## 3. Phase 0: fix the live demo first (30 minutes)

These are in v1 today. Fix them before building anything new, in one commit.

**Copy that goes beyond what Adam has confirmed**

| Where | Today | Change to |
| --- | --- | --- |
| Home hero | "...and someone who answers the phone." | "...and one team to call." |
| Home promise | "The same faces at your door, and one number to call when something comes up." | "One team that knows your property, and one number to call when something comes up." |
| Home, Arrival prep | "Heat up, lights on, groceries in. Your home ready before you are." | "Your home ready before you arrive." |
| Home, Lake homes panel | "Closed up in winter, opened for summer, watched all the time between." | "Seasonal homes, checked on a steady schedule while you are away." |
| Home FAQ, tiers | "Many members start with Core and move up as their needs grow." | "Yes. Tier changes are agreed with us." and keep the "Terms to confirm" note. There are no members yet. |
| How it works FAQ | "No. Most members are not." | "No. We can coordinate access in advance." |

**Footer:** replace `© {{year}} Northern Pinnacle Property Services` with `Northern Pinnacle Property Services · Demo build`. No copyright line and no company-name claim until Adam has a registered name. Add "legal name to confirm" to `CONFIRM.md`.

**Hero:** the eyebrow label sits over a tree and loses contrast. Add a left-to-right scrim behind the hero text so the label and subline pass 4.5:1.

**Log in `CONFIRM.md`:** the lines above that you changed; "drone sweep" and "drone check" (paid drone work needs an FAA Part 107 certificate, and who holds one is unknown; the site never says certified); "arrival prep" scope; where `Twin Cities and northern Minnesota lakes` appears (Adam's own scope wording, towns unconfirmed).

## 4. New site map and routing

17 pages. The offer sits at the centre: Membership leads to three tier pages, and every page reaches Apply in one click.

- **Home** `/`
- **Membership** `/membership.html` (overview, chooser, compare, add-ons summary, terms)
  - **Core Estate Care** `/membership/core.html`
  - **Elite Estate Care** `/membership/elite.html`
  - **Pinnacle Estate Care** `/membership/pinnacle.html`
  - **Add-ons** `/membership/add-ons.html`
- **How it works** `/how-it-works.html`
- **Sample report** `/sample-report.html` (new)
- **Areas** `/areas.html`
- **About** `/about.html`
- **FAQ** `/faq.html` (new, grouped, also feeds tier pages)
- **Contact / Book a consultation** `/contact.html` (new)
- **Apply** `/apply.html` (tier-aware)
- **Thank you** `/thank-you.html` (new)
- **Dashboard** `/dashboard.html` (internal prototype, linked from nowhere)
- **Privacy** `/privacy.html`, **404**
- Optional stretch: **Brand concepts** `/brand-concepts.html` (private, unlinked, see section 11)

**Navigation**

- Header unchanged in shape: Membership, How it works, Sample report, Areas, About, then the "Apply for a place" button. No dropdown.
- Tier pages and the add-ons page share a sub-nav strip under the hero: Core · Elite · Pinnacle · Add-ons, with `aria-current="page"` on the active one. It scrolls horizontally on small screens without clipping the focus ring.
- Footer: three columns (Membership tiers, Company, Contact) plus the roster line.
- Breadcrumb on tier pages: Membership / Elite Estate Care.
- Remove the dashboard link from the footer, the header and the application confirmation. It is mentioned only in `README.md`.

**Routing**

- Keep `.html` URLs. Add redirects in `netlify.toml` only if a path changes.
- `apply.html?tier=core|elite|pinnacle|unsure` preselects the tier. `contact.html?tier=...` does the same. Invalid values fall back to "Not sure yet".
- Confirm on the Netlify Deploy Preview that `/membership` (page) and `/membership/core` (tier page) both resolve, since a page and a folder share a name.

## 5. Tier pages: template and the three tiers

One template, three generated pages. `build.mjs` reads `js/site-data.js` and writes `dist/membership/<id>.html`. Facts come from Adam's current site as captured in v1 `config.js`. Prices respect `showPrices`: when off, the price block shows "Shared on the consultation call." and nothing else changes.

**Facts per tier**

|  | Core Estate Care | Elite Estate Care | Pinnacle Estate Care |
| --- | --- | --- | --- |
| Price | $1,425 a month | $2,250 a month | $3,750 a month |
| Visits | 2 a month | 4 a month | 4 a month plus emergencies |
| Home size | Up to 7,500 sq ft + 1 outbuilding | Up to 7,500 sq ft + 1 outbuilding | Up to 10,000 sq ft + 1 outbuilding |
| Includes | 50-point walk-through; HVAC and utility checks; humidity and water-pressure logs; photo and video reports | Everything in Core; storm response with drone sweep; smart-home upkeep; mechanical audits | Everything in Elite; arrival prep and staging; contractor escort, 4 hours a month; landscape and security audits |
| Role | Entry: steady oversight | Middle tier: adds storm response and mechanical care | Full service for the largest properties |

Prices come from Adam's current site and he says they are flexible and may rise. Never present them as final. A single line in the data file, `priceNote`, is shown in the Terms block: "Prices shown are a starting point and are confirmed on the consultation call."

**Page template (top to bottom)**

1. **Tier hero.** Breadcrumb, tier name as H1 with an italic accent word, one-sentence promise, price block (price, visits line, home-size line), and two buttons: "Apply for this tier" (primary, `apply.html?tier=<id>`) and "Book a consultation" (secondary).
2. **At a glance.** Four facts in a row: visits, home size, reports, response. From data.
3. **What's included.** Grouped list (Visits, Mechanical, Storm and weather, Arrival and projects), one plain sentence per item. Items inherited from the lower tier are quieter and marked "Included from Core". New items are marked "New in Elite" in Brass-deep.
4. **A month with this tier.** A calendar strip showing visit cadence, when reports arrive, and where add-ons would slot in. Label it "Illustrative schedule".
5. **Who it suits.** Three short bullets of drafted copy, each marked draft for Chris's read and logged in `CONFIRM.md`. No invented customer types.
6. **Sample report excerpt.** The Home report card with the checks that tier performs highlighted and the rest dimmed.
7. **Add-ons for this tier.** Which add-ons commonly pair with it, with prices when `showPrices` is on. Only from data.
8. **Compare strip.** The other two tiers as compact cards with "What changes" in one line, plus a link to the full table.
9. **Tier FAQ.** Four to six questions from `site-data.js`, using `<details>`. Terms questions show "To confirm" notes.
10. **Closing call to action.** Dark band: "Apply for this tier" and the roster line.

**Tier-specific emphasis**

- **Core:** reassurance and rhythm. Lead with the written report after every visit. Do not mention an upgrade path as a pattern of members.
- **Elite:** the middle tier that adds storm response, smart-home upkeep and mechanical audits. No "most popular" badge.
- **Pinnacle:** dark hero variant (Spruce). Emphasise arrival prep, contractor escort and larger-home coverage. Show the 10,000 sq ft limit clearly and add "Larger properties are quoted on the consultation call" as a placeholder until confirmed.

**Add-ons page** (`/membership/add-ons.html`)

| Add-on | Price | Pairs with |
| --- | --- | --- |
| Night or weekend dispatch | $225 | All tiers |
| Storm response and drone check | $250 | Core (already included in Elite and Pinnacle) |
| On-site labor or project escort | $150 | All tiers (Pinnacle includes 4 hours of contractor escort a month) |
| National property consultation | $500 | All tiers |

The unit for each price (per visit, per hour, per call) is unconfirmed, and so is whether storm response and drone check are one add-on or two. Show prices as given, put no unit on the page, and log both in `CONFIRM.md`.

## 6. Home and core page upgrades

**Home: new section order**

1. Hero (keep, with the Phase 0 fixes). Add a line under the buttons: "Memberships from $1,425 a month" when `showPrices` is on, linking to Membership.
2. Statement and promise strip (keep, tighten).
3. **Three tiers** directly after the promise strip. Compact cards linking to each tier page, with price, visits and the one line that makes each tier different.
4. **Find your fit** (compact, see section 8).
5. What we look after (keep).
6. Sample report: a short interactive version where the visitor clicks Exterior, HVAC, Water pressure and sees what is checked. Link to `/sample-report.html`.
7. Places we care for (keep).
8. How it works (keep).
9. Roster (keep; real counts only; honours roster mode).
10. FAQ (four from `site-data.js`) and the closing call to action.

**Membership page**

- Hero, then three full tier cards each linking to its page, then the compare table.
- Compare table: sticky header, a highlighted column on hover or focus. On mobile, show one tier at a time with a tier selector built to the WAI-ARIA tabs pattern. If tabs prove fragile, fall back to stacked tier summaries and log why in `BUILD_LOG.md`.
- Add-ons summary with a link to the add-ons page.
- **Terms block** (placeholders). Lines, each with a "To confirm with Adam" note: billing is monthly; a minimum commitment of [length to confirm]; an annual option of [terms to confirm]; notice period; scope and exclusions. Plus the `priceNote`. Do not show any annual total or discount.

**Sample report page**

A full-width example of a visit report: header (property, date, visitor), the 50-point list grouped by Exterior, Interior, Systems and Records, status chips (Clear, Normal, Needs attention), SVG photo thumbnails, a notes section. Everything is labelled "Sample, placeholder data". Add a `CONFIRM.md` line: the real 50-point list comes from Adam's own checklists, which he will send after the proposal, so the grouping here is a placeholder.

**FAQ page**

Four groups: Membership, Visits and reports, Access and security, Pricing and terms. Questions that depend on Adam's decisions show an inline "To confirm" note. Add `FAQPage` JSON-LD only after Adam confirms the answers; keep `noindex`.

**Contact page**

Two ways in: "Apply for a place" and "Book a consultation". See section 7 for how booking works.

**How it works**

Add a timeline for week 1, week 2 and month 1 after joining, plus the 50-point walk-through in four columns. The path shown to visitors is: Apply, a consultation, an intake form, an agreement, then the first walk-through. All timings are marked illustrative.

**About**

Keep the structure. Replace filler with Adam's story prompts as visible bracketed fields. Add a "Standard" strip with three commitments only if Adam confirms them.

**Areas**

Keep the two panels. Add a simple SVG map placeholder of Minnesota with metro and lake regions shaded, labelled "Illustration (placeholder)". Town names stay bracketed. Do not show St. Francis or any town as a service-area claim.

## 7. Conversion system

One goal: a qualified application. Everything else supports it.

| Level | Label | Goes to | Where it appears |
| --- | --- | --- | --- |
| Primary | Apply for a place | `apply.html` (or `?tier=` on tier pages: "Apply for this tier") | Header, hero, tier pages, closing bands |
| Secondary | Book a consultation | `bookingUrl` if set, else `contact.html?tier=...` | Next to the primary on tier and Membership pages |
| Proof | See a sample report | `sample-report.html` | Home report section, tier pages, FAQ |
| Soft | Find your fit | `#find-your-fit` | Home and Membership |

**Consultation booking.** Add `bookingUrl: ''` to the data file. When it is set, "Book a consultation" is a normal link that opens in a new tab with `rel="noopener"`. No embed and no third-party script. When it is empty, the link goes to `contact.html`, which has a short form (name, email, phone, best time, tier of interest, message) stored in `localStorage` through a `submitConsultation()` seam, the same pattern as `submitApplication()`. On the page, the form is labelled "Demo build: nothing is sent."

**Rules**

- Sentence case, one primary button per viewport, secondary as ghost button. Arrow glyph only on primary.
- Tier pages carry the tier through: the Apply form opens at the tier step with the tier preselected and shows a small summary card ("Elite Estate Care, $2,250 a month, 4 visits a month") the visitor can change.
- Mobile sticky bar on tier pages and Membership, showing tier name, price and "Apply". It appears only after the hero's primary button has left the viewport (IntersectionObserver), hides while the footer or the form is in view, and respects `prefers-reduced-motion`.
- Roster messaging stays factual (see below). Never use urgency language such as "nearly full".
- Confirmation (`thank-you.html`): reference number, three steps of what happens next (a consultation, a short intake form, an agreement to sign), response time from config, links to the sample report and the matching tier page. No dashboard link.
- Dashboard funnel (internal): add "Tier page viewed" (counted in `sessionStorage`) and "Consultation requested". Note in the dashboard page header: "Internal prototype of a Phase 2 feature."

**Roster modes**

`site.rosterMode: 'roster' | 'cohort'`, default `roster`.

- `roster`: "{open} of {total} places open", and the waitlist note once full.
- `cohort`: "Founding cohort forming. Applications are reviewed in order, and service starts once the first {cohortStart} members are confirmed." with `cohortStart: 3` as a placeholder.

Both modes use the real counts. Log in `CONFIRM.md` that this is Adam's option and undecided.

**Apply form: fields to add**

Match what the plan page told Adam the application asks:

- Town or lake, and whether it is a metro or lakefront property (extend the existing location field)
- Approximate size and outbuildings (add an outbuildings choice: none, one, more than one)
- Months away each year and how the home is used (year-round, lake home, seasonal)
- Who checks on the home now (optional)
- Any recent problems (optional)
- Tier interest and when they'd like to start (existing)

Keep it to five steps. Fold the new fields into steps 2 and 4. Every new field has a label, an error message and a review-step row.

**Submission seam.** Add `submitMode: 'local' | 'netlify'` to the data file, default `local`. In `netlify` mode, `submitApplication()` posts the form to Netlify Forms (urlencoded POST with `form-name`), and a hidden static copy of the form exists so Netlify detects it. Leave it off. This is the one-line switch the real project uses for the Phase 1 "email to Adam" requirement. Document it in `README.md`.

**Pricing display logic**

- `showPrices: true`: price, "a month", add-on prices, and "from" language on Home.
- `showPrices: false`: replace every price with "Shared on the consultation call.", keep visits and inclusions, and make "Book a consultation" the primary button on tier pages.
- Never show annual totals or discounts.

## 8. Find your fit (compact)

A three-question chooser on Home and Membership, rules in the data file and shown on the page in one line so they can be checked. Inputs: home size (up to 7,500 sq ft, 7,500 to 10,000, over 10,000), how often (a steady rhythm, or weekly), and extras (storm or weather response, arrival prep or contractor escort, neither).

Rules, from confirmed facts only (size limits and what each tier includes):

1. Over 10,000 sq ft: no tier. Output "Larger properties are quoted on the consultation call." with the booking button.
2. 7,500 to 10,000 sq ft: Pinnacle (the only tier that covers the size).
3. Up to 7,500 sq ft and wants arrival prep or contractor escort: Pinnacle.
4. Up to 7,500 sq ft and wants storm response, or weekly visits: Elite.
5. Otherwise: Core.

Output is one recommended tier card with "See this tier" and "Apply for this tier", and the line "A starting point. Confirmed on the consultation call." Always show "Not sure? Book a consultation." This is the first feature to cut if time runs short.

## 9. Build spec: data, files, tech

**Data first.** Create `js/site-data.js` (ES module, pure data, imported by both `build.mjs` and the browser) and migrate `config.js` into it. Keep `config.js` as a thin re-export so v1 scripts don't break. Shape:

```js
export const site = {
  showPrices: true,
  priceNote: 'Prices shown are a starting point and are confirmed on the consultation call.',
  rosterMode: 'roster',            // 'roster' | 'cohort'
  roster: { total: 10, taken: 0, cohortStart: 3 },
  responseTime: 'one business day',
  bookingUrl: '',                  // Adam's Google Calendar booking link, when he has one
  submitMode: 'local',             // 'local' | 'netlify'
  contact: { email: '[to confirm]', phone: '[to confirm]' },
  tiers: [{
    id: 'core', name: 'Core Estate Care', short: 'Core',
    price: 1425, unit: 'a month', visits: '2 visits a month',
    size: 'Up to 7,500 sq ft + 1 outbuilding',
    promise: '...',                // draft copy
    includes: [{ group: 'Visits', items: ['...'] }],
    inheritsFrom: null,            // 'core' for elite, 'elite' for pinnacle
    suits: ['...'],                // draft copy, logged in CONFIRM.md
    addons: ['dispatch', 'consult'],
    faqs: ['q-visits', 'q-change-tier'],
  } /* elite, pinnacle */],
  addons: [{ id, name, price, note }],
  faqs: [{ id, group, q, a, confirm: true }],
  chooser: { /* rules from section 8 */ },
};
```

**Build script changes (`build.mjs`)**

- Add `src/templates/tier.html` and generate `dist/membership/<id>.html` per tier. Use correct relative paths from the sub-folder (`../css/...`, `../assets/...`); a `{{root}}` variable per page keeps links right.
- Add blocks: `<!--tier-hero-->`, `<!--tier-includes-->`, `<!--tier-month-->`, `<!--tier-compare-->`, `<!--faq:group-->`, `<!--chooser-->`. Dependency-free.
- Generate a build-time page list used by the 404 page only. No `sitemap.xml`.
- Fail the build with a clear message on missing partials or data keys.
- Support `NP_INDEXABLE=1 node build.mjs` writing to `dist-lh/` with the `noindex` meta removed, for Lighthouse only. `dist-lh/` is git-ignored and never deployed. `netlify.toml` keeps the `noindex` header and publishes only `dist`.

**New and changed files**

| Path | Purpose |
| --- | --- |
| `js/site-data.js` | Single source of truth |
| `js/chooser.js` | Find your fit logic and rendering |
| `js/cta.js` | Tier carry-through, sticky bar, `?tier=` handling, booking link |
| `js/consult.js` | Consultation form with `submitConsultation()` seam |
| `js/report-demo.js` | Interactive sample-report checks |
| `src/templates/tier.html` | Tier page template |
| `src/membership.html`, `faq.html`, `contact.html`, `sample-report.html`, `thank-you.html`, `add-ons.html` | New or updated pages |
| `css/tiers.css` | Tier page, sub-nav, chooser, sticky bar, mobile compare tabs |
| `netlify.toml` | Keep `noindex`; publish `dist` only |

**Technical requirements**

- Plain HTML, CSS, vanilla JS. No new dependencies. Node 20 or later.
- Performance: no render-blocking scripts, fonts preloaded as in v1, images lazy-loaded below the fold, each page under 250 KB excluding fonts.
- Accessibility: tabs follow the WAI-ARIA tabs pattern; visible focus; 44px touch targets; text contrast at least 4.5:1 (Brass is for rules and large type only; use Brass-deep for small text); `prefers-reduced-motion` honoured; no information carried by colour alone; each form error moves focus to the first invalid field and is announced.
- Privacy: no analytics, no cookies, no third-party requests. `localStorage` and `sessionStorage` only, wrapped in try/catch.
- SEO-ready, not SEO-on: unique title, description and one H1 per page, sensible heading order, descriptive link text. No JSON-LD until Adam confirms facts.
- Astro port notes: logic in modules, data in `site-data.js`, tier pages from one template so they become one dynamic route later.

**Phases and commits** (commit after each; log real timings in `BUILD_LOG.md`)

0. Copy and footer fixes, hero scrim, `CONFIRM.md` lines (section 3).
1. Data model, build changes, tier template. Core page renders.
2. All three tier pages, add-ons page, sub-nav, footer.
3. Tier-aware CTAs, booking link, sticky bar, Apply carry-through and new fields, roster modes, thank-you. **Push `demo-v3` and open the draft PR here. Post the Deploy Preview URL in the PR description.**
4. Home and Membership reorder (with Terms block), compact chooser, sample report page and interactive excerpt, FAQ, Contact.
5. How it works, About, Areas upgrades, SVG map placeholder.
6. QA pass, fixes, docs, final push, update the PR.
7. Stretch only if time and budget remain: brand concepts page (section 11).

**If time runs short, cut in this order:** brand concepts page, Find your fit, mobile compare tabs (use stacked summaries), SVG map, interactive report excerpt. Never cut Phase 0, the tier pages, the tier-aware Apply, or QA.

## 10. Claims guardrails, QA and definition of done

**Claims guardrails**

Leave out until Adam can substantiate: certified or FAA-certified, insured or bonded, licensed, 24/7/365, bank-grade, "our clients include executives", "nearing capacity", "most popular", any guarantee, testimonials, client names, awards, years in business, any statement about existing members, any copyright line or company name that implies a registered entity, and response-time promises other than the configured `responseTime`. Banned words: forensic, sovereign, immutable, institutional, premier, world-class. "Elite Estate Care" is the tier name and is fine. Every unconfirmed fact is a visible placeholder and a line in `CONFIRM.md`. All drafted copy is marked draft for Chris's read.

**Voice**

Quiet, plain, confident. Short sentences, concrete nouns, no hype, no exclamation marks. Headlines use an italic accent of two or three words. Buttons in sentence case. Use "proof of concept" if the phrase is ever needed on a page, never "test".

**QA** (run `tools/shots.py` and `tools/test-flows.py`; extend both)

- Screenshot every page at 375, 768, 1280 and 1680. No horizontal overflow, no console errors. Look at each screenshot and fix what looks wrong, not only what fails a check.
- New tests:
  - each tier page shows the correct price, visits and size from data;
  - `showPrices: false` hides every price on every page;
  - `?tier=elite` preselects Elite on Apply and Contact; an invalid `?tier` falls back to "Not sure yet";
  - Find your fit returns the expected tier for these six inputs: (7,000 sq ft, steady, neither) → Core; (7,000, weekly, neither) → Elite; (7,000, steady, storm response) → Elite; (7,000, steady, arrival prep) → Pinnacle; (9,000, any, any) → Pinnacle; (12,000, any, any) → "quoted on the consultation call";
  - with `bookingUrl` set, "Book a consultation" is a link with `target="_blank"` and `rel="noopener"`; unset, it goes to `contact.html`;
  - `rosterMode: 'cohort'` shows cohort wording and never an open count that isn't real;
  - sub-nav marks the current tier with `aria-current`;
  - sticky bar is absent while the hero button is visible, appears after, and hides near the footer;
  - consultation form validates and stores; Apply stores the new fields; thank-you shows the reference and the right tier link, and has no dashboard link.
- Keyboard-only pass on every page. Contrast check on both Bone and Spruce bands, including Brass.
- `prefers-reduced-motion` check.
- Link check: every internal link resolves, every `<img>` has alt text or is decorative, every page has `noindex`.
- Grep source and `dist/` for banned words, "©", "certified", "insured", "bonded", "24/7", "guarantee" and "most members".
- Lighthouse on `dist-lh/` for Home, a tier page and Apply: aim for 95+ in all four categories; record the scores. Also run once on `dist/` and record that SEO is lower only because of `noindex`.

**Definition of done**

- All 17 pages build and pass QA. Three tier pages show the right price, inclusions and a tier-aware call to action.
- A visitor can go from Home to a submitted application in under two minutes and see the tier they chose on the confirmation.
- `showPrices` can be switched off with one edit and the site still makes sense. `bookingUrl`, `rosterMode` and `submitMode` each work with one edit.
- `README.md`, `CONFIRM.md`, `IMAGERY.md` and `BUILD_LOG.md` are updated. `CONFIRM.md` lists every placeholder and every drafted line.
- Work is on `demo-v3` with a draft PR whose description ends with the session link. Nothing merged.

**Final report to Chris (in chat)**

What shipped, what is still placeholder, the Deploy Preview link, how long each phase actually took, and three recommended improvements. Include an honest read on whether this pace supports a four-week Brand + Web sprint, and what would break it (for example real photography, Adam's slow answers, or the portal decision).

## 11. Stretch: private brand concepts page

Adam called the current look too formal and wants it simpler and fresher. Phase 1 of the real engagement opens with a few logo concepts. If time remains, build `/brand-concepts.html` (private, `noindex`, linked from nowhere, not in the page list).

- Three directions, each shown as a wordmark lockup and a small mark, on Bone and on Spruce, plus a 32px favicon-size test:
  - **A. Quiet serif.** The current direction, simplified: Newsreader wordmark, no spaced capitals, the circle-and-cross mark dropped or reduced.
  - **B. Clean sans.** Hanken Grotesk wordmark, lowercase or sentence case, one small geometric mark.
  - **C. Monogram.** NP in a simple geometric monogram, with the full name set small beside it.
- Marks are original, drawn as SVG, and use no existing brand's shapes. A peak or horizon line is fine as an idea; do not copy anything recognisable.
- Each concept has two lines on what it signals and what it costs (for example, A is the safest and the closest to the demo; C works best small).
- Label the whole page "Drafted concepts for Chris's read". Do not change the live brand. Chris decides what Adam sees.

## 12. Notes for Chris (not instructions for Claude Code)

- Merge PR #3 before running this brief. It carries the CONFIRM.md corrections and the v2 plan page, brief and proposal.
- Keep the demo link away from Adam until the proposal is sent and you decide to show it.
- Prices on tier pages are Adam's current numbers. The proposal prices are yours to set and are separate.
