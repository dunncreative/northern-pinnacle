import { site } from './site-data.js';

let last = null;
try { last = JSON.parse(localStorage.getItem('np-last')); } catch { /* ignore */ }
if (last) {
  document.querySelector('[data-first]').textContent = (last.name || '').split(' ')[0] || 'and welcome';
  document.querySelector('[data-ref]').textContent = 'Reference ' + last.id;
  if (last.kind === 'consultation') document.querySelector('[data-kind]').textContent = 'Consultation requested';
  if (last.waitlisted) document.querySelector('.lead').append(' You are on the waitlist, in order of arrival.');
  const t = site.tiers.find((x) => x.name === last.tier);
  const link = document.querySelector('[data-tier-link]');
  if (t) { link.href = `membership/${t.id}.html`; link.textContent = `See ${t.name}`; }
}
