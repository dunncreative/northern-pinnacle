import { site } from './site-data.js';

const KEY = 'np-consults';
const safe = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

// Seam for the real backend: swap for a Netlify Function or a booking tool later.
export async function submitConsultation(data) {
  const all = safe.get(KEY, []);
  const record = { ...data, id: 'NP-C' + String(Date.now()).slice(-5), received: new Date().toISOString() };
  all.push(record);
  safe.set(KEY, all);
  safe.set('np-last', { kind: 'consultation', name: record.name, id: record.id, tier: record.tier });
  return record;
}

const form = document.getElementById('consult-form');
const sel = form.querySelector('[data-tier-select]');
[...site.tiers.map((t) => t.name), 'Not sure yet'].forEach((n) => { const o = document.createElement('option'); o.textContent = n; sel.append(o); });
const p = new URLSearchParams(location.search).get('tier');
const t = site.tiers.find((x) => x.id === p);
sel.value = t ? t.name : 'Not sure yet';

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = {}; new FormData(form).forEach((v, k) => { d[k] = String(v).trim(); });
  const okName = d.name.length > 1, okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email);
  form.querySelector('#c-name-err').closest('.field').classList.toggle('has-error', !okName);
  form.querySelector('#c-email-err').closest('.field').classList.toggle('has-error', !okEmail);
  if (!okName) return form.elements.name.focus();
  if (!okEmail) return form.elements.email.focus();
  await submitConsultation(d);
  location.href = 'thank-you.html';
});
