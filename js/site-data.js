// Single source of truth. Imported by build.mjs and by the browser. Pure data, no DOM.
// Tier facts come from Adam's current site; confirm before launch (see CONFIRM.md).
export const site = {
  showPrices: true,                        // Adam hasn't decided whether prices are public
  priceNote: 'Prices shown are a starting point and are confirmed on the consultation call.',
  rosterMode: 'roster',                    // 'roster' | 'cohort' (cohort is Adam's option, undecided)
  roster: { total: 10, taken: 0, cohortStart: 3 }, // only ever show the real state; cohortStart is a placeholder
  responseTime: 'one business day',        // confirm with Adam
  bookingUrl: '',                          // Adam's booking link when he has one; empty uses contact.html
  submitMode: 'local',                     // 'local' | 'netlify'
  contact: { email: '[contact email to confirm]', phone: '[phone to confirm]' },

  tiers: [
    {
      id: 'core', name: 'Core Estate Care', short: 'Core', accent: 'steady', visits: '2 visits a month', price: 1425, unit: 'a month',
      size: 'Up to 7,500 sq ft + 1 outbuilding', maxSqft: 7500,
      blurb: 'Scheduled walk-throughs and a written report after every visit.',
      promise: 'Steady oversight, and a written report after every visit.',
      differs: 'The starting point: two visits a month and a report each time.',
      includes: ['50-point walk-through', 'HVAC and utility checks', 'Humidity and water-pressure logs', 'Photo and video reports'],
      fit: 'Suits frequent travellers, homes listed for sale and seasonal owners.',
      suits: ['Frequent travellers and owners who are away for part of the year.', 'Homes listed for sale that need looking after until closing.', 'Homes up to 7,500 sq ft with one outbuilding, such as a garage or boathouse.'],
      addons: ['dispatch', 'storm', 'labor', 'consult'],
      faqs: ['q-visits', 'q-report', 'q-away', 'q-change-tier', 'q-emergency'],
      month: { visits: [2, 4], extra: 'Two visits a month, each followed by a written report.' },
    },
    {
      id: 'elite', name: 'Elite Estate Care', short: 'Elite', accent: 'closer', visits: '4 visits a month', price: 2250, unit: 'a month',
      size: 'Up to 7,500 sq ft + 1 outbuilding', maxSqft: 7500,
      blurb: 'Everything in Core, with storm response and deeper mechanical care.',
      promise: 'Everything in Core, with storm response and deeper mechanical care.',
      differs: 'Adds storm response, smart-home upkeep and mechanical audits, and doubles the visits.',
      includes: ['Everything in Core', 'Post-storm check with drone sweep', 'Smart-home upkeep: router resets and sensor checks', 'Mechanical audits'],
      fit: 'Suits busy family homes and larger acreage.',
      suits: ['Busy family homes that get a lot of use.', 'Larger acreage, where weather and mechanical systems matter most.', 'Owners who want someone at the property every week.'],
      addons: ['dispatch', 'labor', 'consult'],
      faqs: ['q-visits', 'q-storm', 'q-report', 'q-change-tier', 'q-emergency'],
      month: { visits: [1, 2, 3, 4], extra: 'Four visits a month, with storm response when severe weather hits.' },
    },
    {
      id: 'pinnacle', name: 'Pinnacle Estate Care', short: 'Pinnacle', accent: 'in full', visits: '4 visits a month + emergencies', price: 3750, unit: 'a month', dark: true,
      size: 'Up to 10,000 sq ft + 1 outbuilding', maxSqft: 10000,
      blurb: 'The full service, including arrival prep, contractor escort and landscape and security audits.',
      promise: 'The full service for the largest homes, with arrival prep and contractor escort.',
      differs: 'Adds arrival prep, contractor escort, landscape and security audits, and covers up to 10,000 sq ft.',
      includes: ['Everything in Elite', 'Arrival prep: heating or cooling set, the house staged', 'Contractor escort, 4 hours a month', 'Landscape and perimeter checks'],
      fit: 'Suits compounds and larger estates.',
      suits: ['Larger estates, up to 10,000 sq ft with one outbuilding.', 'Owners who want the house ready before every arrival.', 'Properties with contractors and projects to oversee.'],
      addons: ['dispatch', 'labor', 'consult'],
      faqs: ['q-visits', 'q-size', 'q-storm', 'q-change-tier', 'q-emergency'],
      month: { visits: [1, 2, 3, 4], extra: 'Four visits a month, emergency visits, and arrival prep before each stay.' },
    },
  ],

  // Grouped inclusions. `tier` is the tier that introduces the item.
  groups: [
    { group: 'Visits and reports', items: [
      { t: '50-point walk-through', d: 'A set check inside and out on every visit.', tier: 'core' },
      { t: 'Photo and video reports', d: 'A written report with photos after every visit.', tier: 'core' },
      { t: 'Landscape and perimeter checks', d: 'A closer look at the grounds, fences, gates and security hardware.', tier: 'pinnacle' },
    ] },
    { group: 'Mechanical', items: [
      { t: 'HVAC and utility checks', d: 'Heating, cooling and utilities checked on a schedule.', tier: 'core' },
      { t: 'Humidity and water-pressure logs', d: 'Readings recorded so changes show up early.', tier: 'core' },
      { t: 'Smart-home upkeep', d: 'Routers reset when they drop offline, sensors and batteries checked.', tier: 'elite' },
      { t: 'Mechanical audits', d: 'A deeper review of the main systems: well pump, water heater, electrical panel.', tier: 'elite' },
    ] },
    { group: 'Storm and weather', items: [
      { t: 'Post-storm check with drone sweep', d: 'A visit after severe weather, with a drone look at the roof, flashing and trees.', tier: 'elite' },
    ] },
    { group: 'Arrival and projects', items: [
      { t: 'Arrival prep', d: 'Heating or cooling set, the house staged and the season changed over before you arrive.', tier: 'pinnacle' },
      { t: 'Contractor escort, 4 hours a month', d: 'Someone on site with the trades, and their work checked against the invoice.', tier: 'pinnacle' },
    ] },
  ],

  addons: [
    { id: 'dispatch', name: 'Night or weekend dispatch', price: 225, d: 'A visit at night or over a weekend when something can\'t wait.', note: 'Available on any tier.' },
    { id: 'storm', name: 'Storm response and drone check', price: 250, d: 'A check after severe weather, with a drone look at the roofline.', note: 'Already included in Elite and Pinnacle.' },
    { id: 'labor', name: 'On-site labor or project escort', price: 150, d: 'Hands-on help, or one of us on site with your contractor.', note: 'Pinnacle includes 4 hours of contractor escort a month.' },
    { id: 'consult', name: 'National property consultation', price: 500, d: 'Advice for a home outside our usual areas.', note: 'For property outside the usual areas.' },
  ],

  faqs: [
    { id: 'q-visits', group: 'Visits and reports', q: 'How are visits scheduled?', a: 'Visit days are agreed on the consultation call and confirmed in writing.', confirm: true },
    { id: 'q-report', group: 'Visits and reports', q: 'What do I get after a visit?', a: 'A written report with photos: what we checked, what we found, and what we did about it.' },
    { id: 'q-storm', group: 'Visits and reports', q: 'What happens after a big storm?', a: 'We check the property and report back with photos. Elite and Pinnacle include it, with a drone look at the roof and trees.', confirm: true },
    { id: 'q-away', group: 'Access and security', q: 'Do I need to be there?', a: 'No. We can coordinate access in advance.' },
    { id: 'q-keys', group: 'Access and security', q: 'Who holds the keys?', a: 'Handled during the consultation.', confirm: true },
    { id: 'q-emergency', group: 'Access and security', q: 'What if something goes wrong between visits?', a: 'Call the number on your report. Response times are confirmed during the consultation.', confirm: true },
    { id: 'q-size', group: 'Membership', q: 'What if my home is larger, or has several buildings?', a: 'Prices cover one main home and one outbuilding. Compounds, equestrian facilities and homes with several guest houses are quoted individually on the consultation call.', confirm: true },
    { id: 'q-home', group: 'Membership', q: 'I live there most of the year. Is this for me?', a: 'Yes. The same visits cover upkeep, seasonal changeovers and contractor visits, so you can enjoy the home without managing it.' },
    { id: 'q-insurer', group: 'Visits and reports', q: 'Can I share reports with my insurer?', a: 'Yes. Every report is dated and written down, with photos, so you can pass it on.' },
    { id: 'q-contractors', group: 'Access and security', q: 'Will you work with my own contractors?', a: 'Yes. We let them in, stay with them, photograph the finished work and check it against the invoice.' },
    { id: 'q-sell', group: 'Pricing and terms', q: 'What happens if I sell the home?', a: 'Your membership can move to your new home, or pass to the buyer.', confirm: true },
    { id: 'q-areas', group: 'Membership', q: 'What areas do you cover?', a: 'The Twin Cities metro and the northern Minnesota lakes. Homes in other states are handled by consultation. See the areas page, and apply if yours is close.' },
    { id: 'q-reply', group: 'Membership', q: 'How soon will I hear back?', a: 'We reply within {{responseTime}}.' },
    { id: 'q-change-tier', group: 'Pricing and terms', q: 'Can I change tiers later?', a: 'Yes, including moving up a tier for the winter. Changes need 30 days\' written notice.', confirm: true },
    { id: 'q-billing', group: 'Pricing and terms', q: 'How is membership billed?', a: 'Monthly, with a minimum commitment. Paying a year upfront includes one month free.', confirm: true },
    { id: 'q-price', group: 'Pricing and terms', q: 'Are these prices final?', a: 'They are a starting point and are confirmed on the consultation call.', confirm: true },
  ],
  faqGroups: ['Membership', 'Visits and reports', 'Access and security', 'Pricing and terms'],
  homeFaqs: ['q-home', 'q-areas', 'q-reply', 'q-change-tier'],

  // Rules for "Find your fit". First match wins. Derived only from confirmed size limits and inclusions.
  chooser: {
    sizes: [['small', 'Up to 7,500 sq ft'], ['mid', '7,500 to 10,000 sq ft'], ['large', 'Over 10,000 sq ft']],
    often: [['steady', 'A steady rhythm'], ['weekly', 'Weekly']],
    extras: [['none', 'Neither'], ['storm', 'Storm or weather response'], ['arrival', 'Arrival prep or contractor escort']],
    rule: 'Size limits come first (7,500 sq ft for Core and Elite, 10,000 for Pinnacle), then what each tier includes.',
  },

  // Rows for the comparison table: [feature, core, elite, pinnacle]
  compare: [
    ['Scheduled visits', '2 a month', '4 a month', '4 a month + emergencies'],
    ['50-point walk-through', true, true, true],
    ['HVAC and utility checks', true, true, true],
    ['Humidity and water-pressure logs', true, true, true],
    ['Photo and video reports', true, true, true],
    ['Post-storm check with drone sweep', false, true, true],
    ['Smart-home upkeep (router resets, sensors)', false, true, true],
    ['Mechanical audits', false, true, true],
    ['Arrival prep and staging', false, false, true],
    ['Contractor escort, 4 hours a month', false, false, true],
    ['Landscape and perimeter checks', false, false, true],
    ['Home size (+1 outbuilding)', 'Up to 7,500 sq ft', 'Up to 7,500 sq ft', 'Up to 10,000 sq ft'],
    ['Larger homes and compounds', 'Custom quote', 'Custom quote', 'Custom quote'],
  ],
};
