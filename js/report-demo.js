const root = document.querySelector('[data-report]');
const detail = root.querySelector('[data-report-detail]');
const btns = [...root.querySelectorAll('.chk')];
btns.forEach((b) => b.addEventListener('click', () => {
  btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  detail.textContent = b.dataset.d;
}));
