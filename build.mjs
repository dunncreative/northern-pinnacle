// Tiny static build: expands partials, renders config-driven blocks, writes dist/.
// No dependencies. Run: node build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { config } from './js/config.js';

const SRC = 'src', OUT = 'dist';
const partials = Object.fromEntries(
  readdirSync(join(SRC, 'partials')).map((f) => [f.replace(/\.html$/, ''), readFileSync(join(SRC, 'partials', f), 'utf8')])
);

const money = (n) => '$' + n.toLocaleString('en-US');
const { showPrices, roster } = config;
const open = Math.max(roster.total - roster.taken, 0);

function tierCard(t, compact) {
  const price = showPrices
    ? `<p class="price">${money(t.price)}<small>a month</small></p>`
    : `<p class="price price--hidden">Shared on the consultation call.</p>`;
  const body = compact
    ? `<p class="muted small">${t.blurb}</p>`
    : `<ul>${t.includes.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const link = compact ? `<a class="link tier-link" href="membership.html">What's included</a>` : '';
  return `<article class="tier${t.dark ? ' tier--dark' : ''}" data-reveal>
  <p class="label">${t.visits}</p>
  <h3>${t.name}</h3>
  ${price}
  ${body}
  <p class="size">${t.size}</p>
  ${link}
</article>`;
}

const cell = (v) =>
  v === true ? '<span aria-hidden="true">&#10003;</span><span class="sr">Included</span>'
  : v === false ? '<span aria-hidden="true" class="no">&mdash;</span><span class="sr">Not included</span>'
  : v;

function compare() {
  const head = config.tiers.map((t) => `<th scope="col">${t.name.replace(' Estate Care', '')}</th>`).join('');
  const rows = config.compare
    .map(([f, ...v]) => `<tr><th scope="row">${f}</th>${v.map((x) => `<td>${cell(x)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="table-wrap"><table class="compare"><caption class="sr">What each membership tier includes</caption><thead><tr><th scope="col"><span class="sr">Feature</span></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function addons() {
  return `<ul class="addons">${config.addons
    .map((a) => `<li><span>${a.name}</span>${showPrices ? `<b>${money(a.price)}</b>` : ''}</li>`)
    .join('')}</ul>`;
}

function dots(kind) {
  const cls = kind === 'lg' ? 'dots dots--lg' : 'dots';
  const items = Array.from({ length: roster.total }, (_, i) => `<i${i < roster.taken ? ' class="taken"' : ''}></i>`).join('');
  return `<span class="${cls}" role="img" aria-label="${open} of ${roster.total} places open">${items}</span>`;
}

const blocks = {
  'tiers:compact': () => `<div class="tiers tiers--compact">${config.tiers.map((t) => tierCard(t, true)).join('')}</div>`,
  'tiers:full': () => `<div class="tiers">${config.tiers.map((t) => tierCard(t, false)).join('')}</div>`,
  compare,
  addons,
  'dots:mini': () => dots('mini'),
  'dots:lg': () => dots('lg'),
};

const vars = {
  year: String(new Date().getFullYear()),
  contactEmail: config.contactEmail,
  contactPhone: config.contactPhone,
  responseTime: config.responseTime,
  rosterTotal: String(roster.total),
  rosterOpen: String(open),
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

let pages = 0;
for (const file of readdirSync(SRC).filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(join(SRC, file), 'utf8');
  const attrs = {};
  html = html.replace(/<!--page([^>]*)-->\s*/, (_, a) => {
    for (const m of a.matchAll(/(\w+)="([^"]*)"/g)) attrs[m[1]] = m[2];
    return '';
  });
  for (let pass = 0; pass < 4; pass++) {
    html = html.replace(/<!--include:([\w-]+)-->/g, (_, n) => {
      if (!(n in partials)) throw new Error(`Missing partial "${n}" in ${file}`);
      return partials[n];
    });
  }
  html = html.replace(/<!--(tiers:compact|tiers:full|compare|addons|dots:mini|dots:lg)-->/g, (_, k) => blocks[k]());
  const all = { ...vars, ...attrs };
  html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in all ? all[k] : m));
  html = html.replace(/data-nav="([\w-]+)"/g, (m, s) => (s === attrs.slug ? `${m} aria-current="page"` : m));
  const left = html.match(/\{\{\w+\}\}/g);
  if (left) console.warn(`  ! ${file}: unresolved ${[...new Set(left)].join(', ')}`);
  writeFileSync(join(OUT, file), html);
  pages++;
}

for (const d of ['css', 'js', 'assets']) cpSync(d, join(OUT, d), { recursive: true });
for (const f of ['robots.txt', 'favicon.svg']) if (existsSync(f)) cpSync(f, join(OUT, f));
console.log(`Built ${pages} pages to ${OUT}/`);
