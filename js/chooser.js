// Find your fit. Rules are in site-data.js (chooser) and described on the page.
import { site } from './site-data.js';

export function recommend({ size, often, extras }) {
  if (size === 'large') return { id: null, why: 'Larger properties are quoted on the consultation call.' };
  if (size === 'mid') return { id: 'pinnacle', why: 'Pinnacle is the tier that covers homes up to 10,000 sq ft.' };
  if (extras === 'arrival') return { id: 'pinnacle', why: 'Arrival prep and contractor escort are part of Pinnacle.' };
  if (extras === 'storm' || often === 'weekly') return { id: 'elite', why: extras === 'storm' ? 'Storm response is included from Elite.' : 'Elite offers four visits a month.' };
  return { id: 'core', why: 'Core covers a steady rhythm of visits with a written report each time.' };
}

const root = document.querySelector('[data-chooser]');
const out = root.querySelector('[data-out]');
const money = (n) => '$' + n.toLocaleString('en-US');
const inPage = location.pathname.includes('/membership/') ? '../' : '';
const book = site.bookingUrl || `${inPage}contact.html`;
const val = (n) => root.querySelector(`input[name="fit-${n}"]:checked`)?.value;

function render() {
  const r = recommend({ size: val('size'), often: val('often'), extras: val('extras') });
  const t = site.tiers.find((x) => x.id === r.id);
  const bookLink = `<a class="btn btn-ghost" href="${book}"${site.bookingUrl ? ' target="_blank" rel="noopener"' : ''}>Book a consultation</a>`;
  if (!t) {
    out.innerHTML = `<p class="label">A starting point</p><h3>Let us talk it through</h3><p>${r.why}</p><div class="btn-row">${bookLink}</div>`;
    return;
  }
  out.innerHTML = `<p class="label">A starting point</p><h3>${t.name}</h3>${site.showPrices ? `<p class="price-line">${money(t.price)} a month</p>` : ''}<p>${r.why} Confirmed on the consultation call.</p>
    <div class="btn-row"><a class="btn btn-ghost" href="${inPage}membership/${t.id}.html">See this tier</a><a class="btn" href="${inPage}apply.html?tier=${t.id}">Apply for this tier <span class="arr" aria-hidden="true">&rarr;</span></a></div>
    <p class="small muted" style="margin-top:1rem">Not sure? ${bookLink.replace('class="btn btn-ghost"', 'class="link"')}.</p>`;
}
root.addEventListener('change', render);
render();
