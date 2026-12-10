// Switches and source content. Edit here, then run `node build.mjs`.
// Tier data comes from Adam's current site; confirm before launch (see CONFIRM.md).
export const config = {
  showPrices: true,                       // Adam hasn't decided whether prices are public
  roster: { total: 10, taken: 0 },        // only ever show the real state
  responseTime: 'one business day',       // confirm with Adam
  contactEmail: '[contact email to confirm]',
  contactPhone: '[phone to confirm]',
  tiers: [
    {
      id: 'core', name: 'Core Estate Care', visits: '2 visits a month', price: 1425,
      blurb: 'Scheduled walk-throughs and a written report after every visit.',
      includes: ['50-point walk-through', 'HVAC and utility checks', 'Humidity and water-pressure logs', 'Photo and video reports'],
      size: 'Up to 7,500 sq ft + 1 outbuilding',
    },
    {
      id: 'elite', name: 'Elite Estate Care', visits: '4 visits a month', price: 2250,
      blurb: 'Everything in Core, with storm response and deeper mechanical care.',
      includes: ['Everything in Core', 'Storm response with drone sweep', 'Smart-home upkeep', 'Mechanical audits'],
      size: 'Up to 7,500 sq ft + 1 outbuilding',
    },
    {
      id: 'pinnacle', name: 'Pinnacle Estate Care', visits: '4 visits a month + emergencies', price: 3750, dark: true,
      blurb: 'The full service, including arrival prep, contractor escort and landscape and security audits.',
      includes: ['Everything in Elite', 'Arrival prep and staging', 'Contractor escort, 4 hours a month', 'Landscape and security audits'],
      size: 'Up to 10,000 sq ft + 1 outbuilding',
    },
  ],
  addons: [
    { name: 'Night or weekend dispatch', price: 225 },
    { name: 'Storm response and drone check', price: 250 },
    { name: 'On-site labor or project escort', price: 150 },
    { name: 'National property consultation', price: 500 },
  ],
  // Rows for the comparison table: [feature, core, elite, pinnacle]  (true/false or text)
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
