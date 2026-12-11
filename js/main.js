// Header state, mobile menu, reveal-on-scroll.
const header = document.getElementById('site-header');
const toggle = document.querySelector('.menu-toggle');

function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

function setMenu(open) {
  header.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
toggle?.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
document.querySelectorAll('#site-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

const items = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('is-in'));
}

if (document.querySelector('[data-apply]')) import('./apply.js');
if (document.querySelector('[data-dashboard]')) import('./dashboard.js');
if (document.querySelector('[data-consult]')) import('./consult.js');
if (document.querySelector('[data-thanks]')) import('./thanks.js');
if (document.querySelector('[data-chooser]')) import('./chooser.js');
if (document.querySelector('[data-report]')) import('./report-demo.js');
if (document.querySelector('[data-sticky]') || document.querySelector('[data-tier-page]')) import('./cta.js');
