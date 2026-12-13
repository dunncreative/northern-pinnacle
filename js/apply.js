import { config } from './config.js';
import { site } from './site-data.js';

const KEY = 'np-applications', DRAFT = 'np-draft';
const form = document.getElementById('apply-form');
const panels = [...form.querySelectorAll('[data-step]')];
const names = ['About you', 'The property', 'Care', 'Timing', 'Review'];
let step = 1;

const safe = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

// Seam for the real backend: swap this for a Netlify Function call later.
export async function submitApplication(data) {
  const all = safe.get(KEY, []);
  const record = { ...data, id: 'NP-' + String(Date.now()).slice(-6), received: new Date().toISOString(), stage: 'Applied' };
  if (site.submitMode === 'netlify') {
    // One-line switch for the real build: Netlify Forms (the form carries data-netlify when this mode is on).
    const body = new URLSearchParams({ 'form-name': 'application', ...data }).toString();
    const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (!res.ok) throw new Error('send failed');
  }
  all.push(record);
  safe.set(KEY, all);
  safe.set('np-last', { kind: 'application', name: record.name, id: record.id, tier: record.tier, waitlisted: !!data.waitlisted });
  return record;
}

// Roster full state
const params = new URLSearchParams(location.search);
const full = params.get('state') === 'full' || config.roster.taken >= config.roster.total;
if (full) {
  document.querySelector('[data-waitlist]').hidden = false;
  document.querySelector('[data-open]').textContent = '0';
  document.querySelector('.apply-aside .muted').textContent = 'of ' + config.roster.total + ' places open';
  document.querySelector('.apply-aside .dots').setAttribute('aria-label', '0 places open');
  document.querySelectorAll('.apply-aside .dots i').forEach((i) => i.classList.add('taken'));
  form.querySelector('[data-next]').firstChild.textContent = 'Continue ';
}

// Tier choices from config
const tierWrap = form.querySelector('[data-tier-choices]');
const tierNames = [...config.tiers.map((t) => t.name), 'Not sure yet'];
tierNames.forEach((n) => {
  const l = document.createElement('label');
  l.className = 'choice';
  l.innerHTML = `<input type="radio" name="tier" value="${n}" required><span>${n}</span>`;
  tierWrap.append(l);
});

function read() {
  const d = {};
  new FormData(form).forEach((v, k) => { d[k] = d[k] && k === 'addons' ? d[k] + ', ' + String(v).trim() : String(v).trim(); });
  return d;
}
function restore() {
  const saved = safe.get(DRAFT, null);
  if (!saved) return;
  for (const [k, v] of Object.entries(saved.data || {})) {
    const els = form.elements[k];
    if (!els) continue;
    const boxes = (els instanceof RadioNodeList ? [...els] : [els]).filter((e) => e.type === 'checkbox');
    if (boxes.length) { const vals = String(v).split(', '); boxes.forEach((b) => { b.checked = vals.includes(b.value); }); continue; }
    if (els instanceof RadioNodeList) els.value = v; else els.value = v;
  }
  step = Math.min(Math.max(saved.step || 1, 1), 5);
}

// Tier carried in from a tier page: ?tier=core|elite|pinnacle|unsure. Invalid values fall back to "Not sure yet".
const tierParam = params.get('tier');
let carried = null;
if (tierParam !== null) {
  const t = config.tiers.find((x) => x.id === tierParam);
  carried = t ? t.name : 'Not sure yet';
}
function persist() { safe.set(DRAFT, { step, data: read() }); }

function render() {
  panels.forEach((p) => { p.hidden = Number(p.dataset.step) !== step; });
  form.querySelector('[data-step-label]').textContent = `Step ${step} of 5`;
  form.querySelector('[data-step-name]').textContent = names[step - 1];
  form.querySelector('[data-bar]').style.width = step * 20 + '%';
  form.querySelector('[data-back]').hidden = step === 1;
  const next = form.querySelector('[data-next]');
  next.innerHTML = step === 5 ? (full ? 'Join the waitlist' : 'Send application') : 'Continue <span class="arr" aria-hidden="true">&rarr;</span>';
  if (step === 5) buildReview();
}

const validators = {
  1: [['name', (v) => v.length > 1], ['email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)]],
  2: [['location', (v) => v.length > 1], ['size', (v) => !!v], ['outbuildings', (v) => !!v], ['away', (v) => !!v], ['type', (v) => !!v]],
  3: [['tier', (v) => !!v]],
  4: [['start', (v) => !!v]],
  5: [],
};
function validate() {
  const d = read();
  let first = null;
  for (const [k, ok] of validators[step]) {
    const field = form.querySelector(`#${k}-err`)?.closest('.field');
    const good = ok(d[k] || '');
    field?.classList.toggle('has-error', !good);
    if (!good && !first) first = form.querySelector(`[name="${k}"]`);
  }
  first?.focus();
  return !first;
}

function buildReview() {
  const d = read();
  const rows = [['Name', d.name], ['Email', d.email], ['Phone', d.phone || 'Not given'], ['Location', d.location], ['Size', d.size], ['Outbuildings', d.outbuildings], ['Time away', d.away], ['Type', d.type], ['Tier', d.tier], ['Start', d.start], ['Add-ons', d.addons || 'None'], ['Updates', d.updates ? 'Yes' : 'No'], ['Checks on the home now', d.checker || 'Not given'], ['Recent problems', d.problems || 'Not given'], ['Notes', d.notes || 'None']];
  const dl = form.querySelector('[data-review]');
  dl.innerHTML = '';
  rows.forEach(([t, v]) => {
    const div = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = t;
    const dd = document.createElement('dd'); dd.textContent = v;
    div.append(dt, dd); dl.append(div);
  });
}

form.addEventListener('change', persist);
form.addEventListener('input', persist);
form.querySelector('[data-back]').addEventListener('click', () => { step -= 1; persist(); render(); window.scrollTo({ top: 0 }); });
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validate()) return;
  if (step < 5) { step += 1; persist(); render(); form.querySelector('.progress').scrollIntoView({ block: 'center' }); return; }
  const btn = form.querySelector('[data-next]');
  btn.disabled = true;
  try {
    await submitApplication({ ...read(), waitlisted: full });
    safe.del(DRAFT);
    location.href = 'thank-you.html';
    return;
  } catch {
    form.querySelector('[data-status]').textContent = 'Something went wrong. Please try again.';
    btn.disabled = false;
  }
});

restore();
if (carried) {
  const el = [...form.querySelectorAll('input[name=tier]')].find((i) => i.value === carried);
  if (el) el.checked = true;
}
function renderSummary() {
  const box = document.querySelector('[data-tier-summary]');
  const val = form.elements.tier?.value;
  const t = config.tiers.find((x) => x.name === val);
  if (!val) { box.hidden = true; return; }
  box.hidden = false;
  box.querySelector('[data-tier-text]').textContent = t
    ? `${t.name}${config.showPrices ? ', ' + '$' + t.price.toLocaleString('en-US') + ' a month' : ''}, ${t.visits}`
    : 'Not sure yet. We will help you choose on the consultation call.';
}
document.querySelector('[data-tier-change]')?.addEventListener('click', () => { step = 3; persist(); render(); form.querySelector('.progress').scrollIntoView({ block: 'center' }); });
form.addEventListener('change', renderSummary);
renderSummary();
render();
