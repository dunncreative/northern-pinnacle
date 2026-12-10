// Sample data plus anything submitted through the Apply form in this browser.
const KEY = 'np-applications';
const STAGES = ['Visited', 'Applied', 'Consulted', 'Committed', 'Waitlisted'];
const sample = [
  ['Sample household A', 'Wayzata', 'Elite Estate Care', '2026-11-04', 'Committed'],
  ['Sample household B', 'Lake Minnetonka', 'Pinnacle Estate Care', '2026-11-09', 'Consulted'],
  ['Sample household C', 'Brainerd lakes', 'Core Estate Care', '2026-11-12', 'Applied'],
  ['Sample household D', 'Edina', 'Elite Estate Care', '2026-11-15', 'Consulted'],
  ['Sample household E', 'Nisswa', 'Not sure yet', '2026-11-18', 'Applied'],
  ['Sample household F', 'Orono', 'Pinnacle Estate Care', '2026-11-21', 'Waitlisted'],
].map(([name, location, tier, date, stage]) => ({ name, location, tier, date, stage, sample: true }));
const VISITED = 240; // demo figure

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ } };

let sortBy = 'date', dir = -1;
const $ = (s) => document.querySelector(s);

function rows() {
  const mine = read().map((r) => ({ name: r.name, location: r.location, tier: r.tier, date: (r.received || '').slice(0, 10), stage: r.stage, mine: true, id: r.id }));
  return [...mine, ...sample];
}

function render() {
  const all = rows();
  const count = (s) => all.filter((r) => r.stage === s).length;
  const reached = {
    Visited: VISITED,
    Applied: all.length,
    Consulted: all.filter((r) => ['Consulted', 'Committed'].includes(r.stage)).length,
    Committed: count('Committed'),
    Waitlisted: count('Waitlisted'),
  };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '0%');
  $('[data-kpis]').innerHTML = [
    ['Visit to apply', pct(reached.Applied, reached.Visited)],
    ['Apply to consult', pct(reached.Consulted, reached.Applied)],
    ['Consult to commit', pct(reached.Committed, reached.Consulted)],
    ['Waitlisted', String(reached.Waitlisted)],
  ].map(([l, v]) => `<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('');
  $('[data-funnel]').innerHTML = STAGES.map((s) => {
    const w = Math.max((reached[s] / VISITED) * 100, reached[s] ? 2 : 0);
    return `<div class="row"><span class="name">${s}</span><span class="bar"><i style="width:${w}%"></i></span><span class="num">${reached[s]}</span></div>`;
  }).join('');

  const sorted = [...all].sort((a, b) => String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? '')) * dir);
  const tbody = $('[data-rows]');
  tbody.innerHTML = '';
  sorted.forEach((r) => {
    const tr = document.createElement('tr');
    const cells = [r.name, r.location, r.tier, r.date];
    cells.forEach((c, i) => {
      const td = document.createElement('td');
      td.textContent = c || '';
      if (i === 0 && r.mine) { const b = document.createElement('span'); b.className = 'new'; b.textContent = 'You'; td.append(b); }
      tr.append(td);
    });
    const td = document.createElement('td');
    if (r.mine) {
      const sel = document.createElement('select');
      sel.setAttribute('aria-label', 'Stage for ' + r.name);
      STAGES.slice(1).forEach((s) => { const o = new Option(s, s, false, s === r.stage); sel.add(o); });
      sel.addEventListener('change', () => {
        const list = read();
        const hit = list.find((x) => x.id === r.id);
        if (hit) { hit.stage = sel.value; write(list); render(); }
      });
      td.append(sel);
    } else td.textContent = r.stage;
    tr.append(td);
    tbody.append(tr);
  });
}

document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.sort;
  dir = sortBy === k ? -dir : 1; sortBy = k; render();
}));
$('[data-reset]').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } render(); });
render();
