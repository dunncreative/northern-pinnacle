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
      suits: ['Owners who want steady oversight and a written record without extras.', 'Homes up to 7,500 sq ft with one outbuilding.', 'Year-round or seasonal homes that need regular checks.'],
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
      includes: ['Everything in Core', 'Storm response with drone sweep', 'Smart-home upkeep', 'Mechanical audits'],
      suits: ['Homes where weather and mechanical systems matter most.', 'Owners who want a weekly look at the property.', 'Properties with smart-home systems to keep running.'],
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
      includes: ['Everything in Elite', 'Arrival prep and staging', 'Contractor escort, 4 hours a month', 'Landscape and security audits'],
      suits: ['Larger homes, up to 10,000 sq ft with one outbuilding.', 'Owners who want the house ready before every arrival.', 'Properties with contractors and projects to oversee.'],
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
      { t: 'Landscape and security audits', d: 'A closer look at the grounds and the security hardware.', tier: 'pinnacle' },
    ] },
    { group: 'Mechanical', items: [
      { t: 'HVAC and utility checks', d: 'Heating, cooling and utilities checked on a schedule.', tier: 'core' },
      { t: 'Humidity and water-pressure logs', d: 'Readings recorded so changes show up early.', tier: 'core' },
      { t: 'Smart-home upkeep', d: 'Connected systems checked and kept online.', tier: 'elite' },
      { t: 'Mechanical audits', d: 'A deeper review of the home’s main systems.', tier: 'elite' },
    ] },
    { group: 'Storm and weather', items: [
      { t: 'Storm response with drone sweep', d: 'A check after severe weather, with a roofline sweep.', tier: 'elite' },
    ] },
    { group: 'Arrival and projects', items: [
      { t: 'Arrival prep and staging', d: 'Your home made ready before you arrive.', tier: 'pinnacle' },
      { t: 'Contractor escort, 4 hours a month', d: 'Someone on site with the trades while you are away.', tier: 'pinnacle' },
    ] },
  ],

  addons: [
    { id: 'dispatch', name: 'Night or weekend dispatch', price: 225, note: 'Available on any tier.' },
    { id: 'storm', name: 'Storm response and drone check', price: 250, note: 'Already included in Elite and Pinnacle.' },
    { id: 'labor', name: 'On-site labor or project escort', price: 150, note: 'Pinnacle includes 4 hours of contractor escort a month.' },
    { id: 'consult', name: 'National property consultation', price: 500, note: 'For property outside the usual areas.' },
  ],

  faqs: [
    { id: 'q-visits', group: 'Visits and reports', q: 'How are visits scheduled?', a: 'Visit days are agreed on the consultation call and confirmed in writing.', confirm: true },
    { id: 'q-report', group: 'Visits and reports', q: 'What do I get after a visit?', a: 'A written report with photos: what we checked, what we found, and what we did about it.' },
    { id: 'q-storm', group: 'Visits and reports', q: 'How does storm response work?', a: 'After severe weather we check the property and report back. Elite and Pinnacle include it, with a roofline sweep.', confirm: true },
    { id: 'q-away', group: 'Access and security', q: 'Do I need to be there?', a: 'No. We can coordinate access in advance.' },
    { id: 'q-keys', group: 'Access and security', q: 'Who holds the keys?', a: 'Handled during the consultation.', confirm: true },
    { id: 'q-emergency', group: 'Access and security', q: 'What if something goes wrong between visits?', a: 'Call the number on your report. Response times are confirmed during the consultation.', confirm: true },
    { id: 'q-size', group: 'Membership', q: 'What if my home is larger than 10,000 sq ft?', a: 'Larger properties are quoted on the consultation call.', confirm: true },
    { id: 'q-areas', group: 'Membership', q: 'What areas do you cover?', a: 'The Twin Cities and the northern Minnesota lakes. See the areas page for the current list, and apply if yours is close.' },
    { id: 'q-reply', group: 'Membership', q: 'How soon will I hear back?', a: 'We reply within {{responseTime}}.' },
    { id: 'q-change-tier', group: 'Pricing and terms', q: 'Can I change tiers later?', a: 'Yes. Tier changes are agreed with us.', confirm: true },
    { id: 'q-billing', group: 'Pricing and terms', q: 'How is membership billed?', a: 'Monthly. Minimum commitment and any annual option are set out in the terms.', confirm: true },
    { id: 'q-price', group: 'Pricing and terms', q: 'Are these prices final?', a: 'They are a starting point and are confirmed on the consultation call.', confirm: true },
  ],
  faqGroups: ['Membership', 'Visits and reports', 'Access and security', 'Pricing and terms'],
  homeFaqs: ['q-areas', 'q-reply', 'q-change-tier', 'q-away'],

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
    ['Storm response with drone sweep', false, true, true],
    ['Smart-home upkeep', false, true, true],
    ['Mechanical audits', false, true, true],
    ['Arrival prep and staging', false, false, true],
    ['Contractor escort, 4 hours a month', false, false, true],
    ['Landscape and security audits', false, false, true],
    ['Home size', 'Up to 7,500 sq ft', 'Up to 7,500 sq ft', 'Up to 10,000 sq ft'],
  ],
};
