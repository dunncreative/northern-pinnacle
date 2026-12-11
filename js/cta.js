// Sticky mobile apply bar and tier-view counting.
// The bar appears only after the hero button has left the viewport, and hides near the footer.
const bar = document.querySelector('[data-sticky]');
const hero = document.querySelector('[data-hero-cta]');
const foot = document.querySelector('.site-footer');
if (bar && hero && 'IntersectionObserver' in window) {
  let heroGone = false, footVisible = false;
  const update = () => { bar.hidden = !(heroGone && !footVisible); };
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }).observe(hero);
  if (foot) new IntersectionObserver(([e]) => { footVisible = e.isIntersecting; update(); }).observe(foot);
}
// Count tier page views for the internal dashboard (this browser, this session).
try {
  const m = location.pathname.match(/membership\/(core|elite|pinnacle)\.html$/);
  if (m) {
    const v = JSON.parse(sessionStorage.getItem('np-tier-views') || '{}');
    v[m[1]] = (v[m[1]] || 0) + 1;
    sessionStorage.setItem('np-tier-views', JSON.stringify(v));
  }
} catch { /* storage unavailable */ }
