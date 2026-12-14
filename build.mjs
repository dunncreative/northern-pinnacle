// Tiny static build: expands partials, renders data-driven blocks, writes dist/.
// No dependencies. Run: node build.mjs   (NP_INDEXABLE=1 builds dist-lh/ without noindex, for Lighthouse only)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from './js/site-data.js';

const SRC = 'src';
const INDEXABLE = process.env.NP_INDEXABLE === '1';
const OUT = INDEXABLE ? 'dist-lh' : 'dist';
const partials = Object.fromEntries(
  readdirSync(join(SRC, 'partials')).map((f) => [f.replace(/\.html$/, ''), readFileSync(join(SRC, 'partials', f), 'utf8')])
);
const need = (v, what) => { if (v === undefined || v === null) throw new Error(`Missing data: ${what}`); return v; };

const money = (n) => '$' + n.toLocaleString('en-US');
const { showPrices, roster } = site;
const open = Math.max(roster.total - roster.taken, 0);
const cohort = site.rosterMode === 'cohort';
const founding = !cohort && roster.taken === 0; // no members yet: never show an empty count
const rosterLine = cohort ? `Founding cohort forming` : founding ? 'Founding places open now' : `${open} of ${roster.total} places open`;
const rosterNote = cohort
  ? `Applications are reviewed in order. Service starts once the first ${roster.cohortStart} members are confirmed.`
  : `We take on no more than ${roster.total} homes, so every one gets real attention. Places are offered in the order applications arrive.`;
const tierById = Object.fromEntries(site.tiers.map((t) => [t.id, t]));
const addonById = Object.fromEntries(site.addons.map((a) => [a.id, a]));
const faqById = Object.fromEntries(site.faqs.map((f) => [f.id, f]));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const applyHref = (t) => `apply.html?tier=${t ? t.id : 'unsure'}`;
const bookHref = (t) => site.bookingUrl || `contact.html?tier=${t ? t.id : 'unsure'}`;
const bookAttrs = site.bookingUrl ? ' target="_blank" rel="noopener"' : '';
const bookBtn = (t, cls = 'btn btn-ghost') => `<a class="${cls}" href="${bookHref(t)}"${bookAttrs}>Book a consultation</a>`;

const priceBlock = (t) => showPrices
  ? `<p class="price">${money(t.price)}<small>${t.unit}</small></p>`
  : `<p class="price price--hidden">Shared on the consultation call.</p>`;

function tierCard(t, compact) {
  const body = compact
    ? `<p class="muted small">${t.differs}</p>`
    : `<ul>${t.includes.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  return `<article class="tier${t.dark ? ' tier--dark' : ''}" data-reveal>
  <p class="label">${t.visits}</p>
  <h3>${t.name}</h3>
  ${priceBlock(t)}
  <p class="tier-fit">${t.fit}</p>
  ${body}
  <p class="size">${t.size}</p>
  <p class="tier-links"><a class="link tier-link" href="membership/${t.id}.html">See this tier</a></p>
</article>`;
}

const cell = (v) =>
  v === true ? '<span aria-hidden="true">&#10003;</span><span class="sr">Included</span>'
  : v === false ? '<span aria-hidden="true" class="no">&mdash;</span><span class="sr">Not included</span>'
  : v;

function compare() {
  const head = site.tiers.map((t) => `<th scope="col"><a href="membership/${t.id}.html">${t.short}</a></th>`).join('');
  const rows = site.compare.map(([f, ...v]) => `<tr><th scope="row">${f}</th>${v.map((x) => `<td>${cell(x)}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table class="compare"><caption class="sr">What each membership tier includes</caption><thead><tr><th scope="col"><span class="sr">Feature</span></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

const addonsList = (ids) => `<ul class="addons">${(ids ? ids.map((i) => addonById[i]) : site.addons)
  .map((a) => `<li><span>${a.name}${a.d ? `<small>${a.d}</small>` : ''}</span>${showPrices ? `<b>${money(a.price)}</b>` : ''}</li>`).join('')}</ul>`;

function dots(kind) {
  const cls = kind === 'lg' ? 'dots dots--lg' : 'dots';
  const items = Array.from({ length: roster.total }, (_, i) => `<i${i < roster.taken ? ' class="taken"' : ''}></i>`).join('');
  return `<span class="${cls}" role="img" aria-label="${cohort ? 'Founding cohort forming' : founding ? `${roster.total} places, founding places open now` : `${open} of ${roster.total} places open`}">${items}</span>`;
}

const faqItem = (f) => `<details><summary>${f.q}</summary><p>${f.a}${f.confirm ? ' <span class="placeholder-note">To confirm with Adam</span>' : ''}</p></details>`;
const faqList = (ids) => `<div class="faq">${ids.map((i) => faqItem(need(faqById[i], 'faq ' + i))).join('')}</div>`;

function chooser() {
  const c = site.chooser;
  const grp = (name, label, opts, def) => `<fieldset class="choices" data-q="${name}"><legend>${label}</legend>${opts.map(([v, l]) =>
    `<label class="choice"><input type="radio" name="fit-${name}" value="${v}"${v === def ? ' checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>`;
  return `<div class="chooser" id="find-your-fit" data-chooser>
  <div class="chooser__q">
    ${grp('size', 'Home size', c.sizes, 'small')}
    ${grp('often', 'How often', c.often, 'steady')}
    ${grp('extras', 'Do you want', c.extras, 'none')}
  </div>
  <div class="chooser__out" data-out aria-live="polite"></div>
  <p class="muted small chooser__rule">${c.rule}</p>
</div>`;
}

// ---- tier page blocks
function groupsFor(t) {
  const rank = { core: 0, elite: 1, pinnacle: 2 };
  return site.groups.map((g) => {
    const items = g.items.filter((i) => rank[i.tier] <= rank[t.id]);
    if (!items.length) return '';
    return `<div class="inc-group"><h3>${g.group}</h3><ul>${items.map((i) => {
      const inherited = i.tier !== t.id;
      const tag = inherited ? `Included from ${tierById[i.tier].short}` : (t.id === 'core' ? '' : `New in ${t.short}`);
      return `<li class="${inherited ? 'is-inherited' : 'is-new'}"><b>${i.t}</b><span>${i.d}</span>${tag ? `<em class="inc-tag">${tag}</em>` : ''}</li>`;
    }).join('')}</ul></div>`;
  }).join('');
}
function monthStrip(t) {
  const weeks = [1, 2, 3, 4].map((w) => {
    const v = t.month.visits.includes(w);
    const chips = [v ? '<span class="chip chip--v">Visit</span><span class="chip">Report</span>' : '<span class="chip chip--q">No visit</span>'];
    if (t.id !== 'core' && w === 2) chips.push('<span class="chip chip--a">Storm check if needed</span>');
    if (t.id === 'pinnacle' && w === 4) chips.push('<span class="chip chip--a">Arrival prep before a stay</span>');
    return `<li><b>Week ${w}</b>${chips.join('')}</li>`;
  }).join('');
  return `<ol class="month">${weeks}</ol><p class="muted small">${t.month.extra} Illustrative schedule. Visit timing is confirmed on the consultation call.</p>`;
}
function reportExcerpt(t) {
  const rank = { core: 0, elite: 1, pinnacle: 2 };
  const checks = [['Exterior', 'Clear', 'core'], ['Doors and windows', 'Secure', 'core'], ['HVAC', 'Normal', 'core'], ['Water pressure', 'Normal', 'core'],
    ['Humidity', '41%', 'core'], ['Smart home', 'Online', 'elite'], ['Storm check', 'Done', 'elite'], ['Landscape and security', 'Reviewed', 'pinnacle']];
  return `<div class="report"><header><h3>Visit report</h3><span>Sample</span></header><ul>${checks.map(([n, v, tier]) =>
    `<li class="${rank[tier] <= rank[t.id] ? 'on' : 'off'}"><b>${n}</b> ${rank[tier] <= rank[t.id] ? v : 'Not in this tier'}</li>`).join('')}</ul><p class="note">Sample report with placeholder data. Checks in this tier are highlighted.</p></div>`;
}
const subnav = (cur) => `<nav class="subnav" aria-label="Membership tiers"><div class="wrap">${site.tiers.map((t) =>
  `<a href="./${t.id}.html"${cur === t.id ? ' aria-current="page"' : ''}>${t.short}</a>`).join('')}<a href="./add-ons.html"${cur === 'add-ons' ? ' aria-current="page"' : ''}>Add-ons</a></div></nav>`;
const stickyBar = (name, price, href) => `<div class="sticky-bar" data-sticky hidden><div class="wrap"><span><b>${name}</b>${price ? ` &middot; ${price}` : ''}</span><a class="btn btn-sm" href="${href}">Apply</a></div></div>`;

function tierBlocks(t) {
  const others = site.tiers.filter((x) => x.id !== t.id);
  const sizeNote = t.id === 'pinnacle' ? `<p class="muted small" style="margin-top:1rem">Compounds, equestrian facilities and homes with several guest houses are quoted individually.</p>` : '';
  return {
    'tier-subnav': () => subnav(t.id),
    'tier-hero': () => `<section class="page-hero tier-hero${t.dark ? ' on-dark' : ''}"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="../membership.html">Membership</a> <span aria-hidden="true">/</span> <span aria-current="page">${t.name}</span></nav>
  <h1>${t.short}, <em>${t.accent}.</em></h1>
  <p class="lead">${t.promise}</p>
  <div class="tier-hero__price">${priceBlock(t)}<p class="muted">${t.visits} &middot; ${t.size}</p></div>
  <div class="btn-row"><a class="btn" href="../${applyHref(t)}" data-hero-cta>Apply for this tier <span class="arr" aria-hidden="true">&rarr;</span></a>${bookBtn(t).replace('href="contact', 'href="../contact').replace(/class="btn btn-ghost"/, 'class="btn btn-ghost"')}</div>
</div></section>`,
    'tier-glance': () => `<section class="section" style="padding-block:clamp(2.5rem,5vw,4rem)"><div class="wrap"><dl class="glance">
  <div><dt>Visits</dt><dd>${t.visits}</dd></div><div><dt>Home size</dt><dd>${t.size}</dd></div>
  <div><dt>Reports</dt><dd>Written, with photos, after every visit</dd></div><div><dt>Response</dt><dd>We reply within ${site.responseTime}</dd></div>
</dl>${sizeNote}</div></section>`,
    'tier-includes': () => `<section class="section band-stone"><div class="wrap"><p class="label">What is included</p><h2 style="margin:1.2rem 0 2.5rem">Everything <em>in ${t.short}.</em></h2><div class="inc">${groupsFor(t)}</div></div></section>`,
    'tier-month': () => `<section class="section"><div class="wrap"><div class="split"><div><p class="label">A month with ${t.short}</p><h2>What <em>to expect.</em></h2></div><div>${monthStrip(t)}</div></div></div></section>`,
    'tier-suits': () => `<section class="section band-stone"><div class="wrap"><div class="split"><div><p class="label">Who it suits</p><h2>Is this <em>the one?</em></h2></div><div><ul class="suits">${t.suits.map((s) => `<li>${s}</li>`).join('')}</ul><p class="placeholder-note" style="margin-top:1rem">Draft copy for Chris's read</p></div></div></div></section>`,
    'tier-report': () => `<section class="section"><div class="wrap"><div class="split"><div><p class="label">Proof</p><h2>You see <em>what we see.</em></h2><p class="muted">Every visit ends with a written report.</p><p style="margin-top:1.4rem"><a class="link" href="../sample-report.html">See a sample report</a></p></div>${reportExcerpt(t)}</div></div></section>`,
    'tier-addons': () => `<section class="section band-stone"><div class="wrap"><div class="split"><div><p class="label">Add-ons</p><h2>If you need <em>a little more.</em></h2><p class="muted">Add-ons that commonly pair with ${t.short}.</p><p style="margin-top:1.4rem"><a class="link" href="./add-ons.html">All add-ons</a></p></div>${addonsList(t.addons)}</div></div></section>`,
    'tier-compare': () => `<section class="section"><div class="wrap"><p class="label">Other tiers</p><h2 style="margin:1.2rem 0 2.5rem">What <em>changes.</em></h2><div class="tiers tiers--two">${others.map((o) => `<article class="tier${o.dark ? ' tier--dark' : ''}"><p class="label">${o.visits}</p><h3>${o.name}</h3>${priceBlock(o)}<p class="muted small">${o.differs}</p><p class="tier-links"><a class="link tier-link" href="./${o.id}.html">See ${o.short}</a></p></article>`).join('')}</div><p style="margin-top:2rem"><a class="link" href="../membership.html#compare">Compare every detail</a></p></div></section>`,
    'tier-faq': () => `<section class="section band-stone"><div class="wrap"><div class="split"><div><p class="label">Questions</p><h2>About ${t.short}.</h2></div>${faqList(t.faqs)}</div></div></section>`,
    'tier-close': () => `<section class="section band-spruce on-dark"><div class="wrap closing"><p class="label">${rosterLine}</p><h2 style="margin-top:1.2rem">Make it <em>yours.</em></h2><div class="btn-row"><a class="btn" href="../${applyHref(t)}">Apply for this tier <span class="arr" aria-hidden="true">&rarr;</span></a></div></div></section>${stickyBar(t.name, showPrices ? `${money(t.price)} a month` : '', '../' + applyHref(t))}`,
  };
}

const blocks = {
  'tiers:compact': () => `<div class="tiers tiers--compact">${site.tiers.map((t) => tierCard(t, true)).join('')}</div>`,
  'tiers:full': () => `<div class="tiers">${site.tiers.map((t) => tierCard(t, false)).join('')}</div>`,
  compare, addons: () => addonsList(),
  'dots:mini': () => dots('mini'), 'dots:lg': () => dots('lg'),
  chooser, 'faq:home': () => faqList(site.homeFaqs),
  'faq:all': () => site.faqGroups.map((g) => `<section class="section${g === 'Visits and reports' || g === 'Pricing and terms' ? ' band-stone' : ''}"><div class="wrap"><div class="split"><div><p class="label">${g}</p></div>${faqList(site.faqs.filter((f) => f.group === g).map((f) => f.id))}</div></div></section>`).join('\n'),
  sticky: () => stickyBar('Membership', showPrices ? `from ${money(Math.min(...site.tiers.map((t) => t.price)))} a month` : '', 'apply.html'),
};
const blockRe = /<!--(tiers:compact|tiers:full|compare|addons|dots:mini|dots:lg|chooser|faq:home|faq:all|sticky)-->/g;

const vars = {
  year: String(new Date().getFullYear()),
  contactEmail: site.contact.email, contactPhone: site.contact.phone,
  responseTime: site.responseTime, rosterTotal: String(roster.total), rosterOpen: String(open),
  rosterLine, rosterNote, rosterHeading: cohort ? 'Founding cohort forming' : founding ? `A roster of ${roster.total} homes.` : `${open} of ${roster.total} places open`,
  formAttrs: site.submitMode === 'netlify' ? ' data-netlify="true" name="application"' : '',
  priceNote: site.priceNote, bookHref: bookHref(null), applyHref: applyHref(null),
  bookAttrs, minPrice: money(Math.min(...site.tiers.map((t) => t.price))),
  heroNote: `Membership by application &middot; a roster of ${roster.total} homes`,
  minPriceLine: showPrices ? `Memberships from ${money(Math.min(...site.tiers.map((t) => t.price)))} a month` : 'Pricing is shared on the consultation call',
};

function render(html, attrs, extraBlocks = {}, sub = false) {
  for (let pass = 0; pass < 4; pass++) {
    html = html.replace(/<!--include:([\w-]+)-->/g, (_, n) => {
      if (!(n in partials)) throw new Error(`Missing partial "${n}"`);
      return partials[n];
    });
  }
  const all = { ...blocks, ...extraBlocks };
  html = html.replace(blockRe, (_, k) => all[k]());
  html = html.replace(/<!--(tier-[\w]+)-->/g, (_, k) => { if (!all[k]) throw new Error(`Missing block ${k}`); return all[k](); });
  const vv = { ...vars, ...attrs };
  html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vv ? vv[k] : m));
  html = html.replace(/data-nav="([\w-]+)"/g, (m, s) => (s === attrs.slug ? `${m} aria-current="page"` : m));
  if (sub) html = html.replace(/(href|src)="(?!https?:|#|\/|mailto:|tel:|\.\.\/|\.\/)([^"]*)"/g, '$1="../$2"');
  if (INDEXABLE) html = html.replace(/<meta name="robots"[^>]*>\n?/, '');
  const left = html.match(/\{\{\w+\}\}/g);
  if (left) console.warn(`  ! unresolved ${[...new Set(left)].join(', ')} in ${attrs.slug}`);
  return html;
}
const wrap = (hero, main) => `<!--include:head-->\n<body data-hero="${hero}">\n<a class="skip" href="#main">Skip to content</a>\n<!--include:header-->\n<main id="main">\n${main}\n</main>\n<!--include:footer-->\n</body></html>`;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'membership'), { recursive: true });
let pages = 0;
for (const file of readdirSync(SRC).filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(join(SRC, file), 'utf8');
  const attrs = {};
  html = html.replace(/<!--page([^>]*)-->\s*/, (_, a) => { for (const m of a.matchAll(/(\w+)="([^"]*)"/g)) attrs[m[1]] = m[2]; return ''; });
  writeFileSync(join(OUT, file), render(html, attrs));
  pages++;
}
// tier pages from one template
const tierTpl = readFileSync(join(SRC, 'templates', 'tier.html'), 'utf8');
for (const t of site.tiers) {
  const attrs = { title: `${t.name}`, description: `${t.name}: ${t.promise} Demo build.`, slug: 'membership' };
  writeFileSync(join(OUT, 'membership', `${t.id}.html`), render(wrap(t.dark ? 'dark' : 'light', tierTpl), attrs, tierBlocks(t), true));
  pages++;
}
const addonsTpl = readFileSync(join(SRC, 'templates', 'addons.html'), 'utf8');
writeFileSync(join(OUT, 'membership', 'add-ons.html'), render(wrap('light', addonsTpl), { title: 'Add-ons', description: 'Optional add-ons for any membership tier. Demo build.', slug: 'membership' }, { 'tier-subnav': () => subnav('add-ons') }, true));
pages++;

for (const d of ['css', 'js', 'assets']) cpSync(d, join(OUT, d), { recursive: true });
for (const f of ['robots.txt', 'favicon.svg']) if (existsSync(f)) cpSync(f, join(OUT, f));
console.log(`Built ${pages} pages to ${OUT}/`);
