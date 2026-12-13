"""Behaviour checks for v3. Serves dist/ on :4175. Run: node build.mjs && python3 tools/test-flows.py"""
import threading, http.server, socketserver, functools, re, subprocess, sys
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message = lambda *a, **k: None
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory='dist'); H.log_message = lambda *a, **k: None
socketserver.TCPServer.allow_reuse_address = True
threading.Thread(target=socketserver.TCPServer(('', 4175), H).serve_forever, daemon=True).start()
U = 'http://localhost:4175/'
fails = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m)
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    # tier pages render data
    for tid, price, visits, size in [('core', '$1,425', '2 visits a month', '7,500'), ('elite', '$2,250', '4 visits a month', '7,500'), ('pinnacle', '$3,750', '4 visits a month + emergencies', '10,000')]:
        pg.goto(U + f'membership/{tid}.html'); t = pg.inner_text('main')
        ok(price in t and visits in t and size in t, f'{tid} page shows price, visits, size')
        ok(f'apply.html?tier={tid}' in pg.inner_html('.tier-hero'), f'{tid} hero apply link carries the tier')
        ok(pg.get_attribute('.subnav a[aria-current=page]', 'href') == f'./{tid}.html', f'{tid} sub-nav marks current')
    # booking link: unset -> contact page
    pg.goto(U + 'membership/elite.html'); ok('contact.html?tier=elite' in pg.inner_html('.tier-hero'), 'consultation goes to contact with tier when no bookingUrl')
    # apply carry-through
    pg.goto(U + 'apply.html?tier=elite'); pg.evaluate('localStorage.clear()'); pg.goto(U + 'apply.html?tier=elite'); pg.wait_for_selector('[data-tier-summary]:not([hidden])')
    ok('Elite Estate Care' in pg.inner_text('[data-tier-summary]') and '$2,250' in pg.inner_text('[data-tier-summary]'), 'apply shows tier summary for ?tier=elite')
    pg.goto(U + 'apply.html?tier=bogus'); pg.wait_for_selector('[data-tier-summary]:not([hidden])'); ok('Not sure yet' in pg.inner_text('[data-tier-summary]'), 'invalid ?tier falls back to Not sure yet')
    pg.evaluate('localStorage.clear()'); pg.goto(U + 'apply.html?tier=pinnacle')
    ok(not pg.is_visible('[data-back]'), 'Back hidden on step 1')
    pg.click('[data-next]'); ok(pg.is_visible('#name-err'), 'empty name shows error')
    pg.fill('#name', 'Test Person'); pg.fill('#email', 'bad'); pg.click('[data-next]'); ok(pg.is_visible('#email-err'), 'invalid email blocked')
    pg.fill('#email', 'a@b.co'); pg.click('[data-next]')
    pg.fill('#location', 'Wayzata'); pg.select_option('#size', index=3); pg.click('[data-next]')
    ok(pg.is_visible('#outbuildings-err') and pg.is_visible('#away-err'), 'new property fields are required')
    pg.select_option('#outbuildings', 'One'); pg.select_option('#away', '3 to 6 months'); pg.check('input[name=type][value="Lake home"]', force=True); pg.click('[data-next]')
    ok('step 3 of 5' in pg.inner_text('[data-step-label]').lower(), 'reaches step 3')
    ok(pg.locator('input[name=tier]:checked').get_attribute('value') == 'Pinnacle Estate Care', 'tier preselected from URL')
    pg.click('[data-next]'); pg.locator('input[name=start]').first.check(force=True); pg.fill('#checker', 'A neighbour'); pg.click('[data-next]')
    rv = pg.inner_text('[data-review]'); ok('Wayzata' in rv and 'More than' not in rv and '3 to 6 months' in rv and 'A neighbour' in rv, 'review shows new fields')
    pg.click('[data-next]'); pg.wait_for_url('**/thank-you.html'); pg.wait_for_function("document.querySelector('[data-ref]').textContent.startsWith('Reference')")
    t = pg.inner_text('main'); ok('reference np-' in t.lower() and 'Test' in t, 'thank-you shows name and reference')
    ok('dashboard' not in pg.inner_html('main').lower(), 'thank-you has no dashboard link')
    ok('pinnacle.html' in pg.get_attribute('[data-tier-link]', 'href'), 'thank-you links the chosen tier page')
    pg.goto(U + 'dashboard.html'); ok('Test Person' in pg.inner_text('[data-rows]'), 'submission appears on dashboard')
    pg.click('[data-reset]'); ok('Test Person' not in pg.inner_text('[data-rows]'), 'reset clears submissions')
    pg.goto(U + 'apply.html?state=full'); pg.wait_for_timeout(400); ok(pg.is_visible('[data-waitlist]'), '?state=full waitlist shown')
    # consultation form
    pg.goto(U + 'contact.html?tier=core'); ok(pg.input_value('#c-tier') == 'Core Estate Care', 'contact preselects tier')
    pg.click('#consult-form button[type=submit]'); ok(pg.is_visible('#c-name-err'), 'consultation form validates')
    pg.fill('#c-name', 'Pat Lee'); pg.fill('#c-email', 'pat@x.co'); pg.click('#consult-form button[type=submit]'); pg.wait_for_url('**/thank-you.html'); pg.wait_for_function("document.querySelector('[data-ref]').textContent.startsWith('Reference')")
    ok('consultation requested' in pg.inner_text('[data-kind]').lower() and 'NP-C' in pg.inner_text('[data-ref]'), 'consultation stored and confirmed')
    # chooser
    pg.goto(U + 'membership.html')
    combos = [('small', 'steady', 'none', 'Core'), ('small', 'weekly', 'none', 'Elite'), ('small', 'steady', 'storm', 'Elite'), ('small', 'steady', 'arrival', 'Pinnacle'), ('mid', 'steady', 'none', 'Pinnacle'), ('large', 'steady', 'none', 'quoted')]
    for s, o, e, want in combos:
        for n, v in (('size', s), ('often', o), ('extras', e)): pg.check(f'input[name="fit-{n}"][value="{v}"]', force=True)
        out = pg.inner_text('[data-out]')
        ok((want in out) if want != 'quoted' else ('quoted' in out), f'chooser {s}/{o}/{e} -> {want}')
    # sticky bar on mobile
    m = b.new_context(viewport={'width': 390, 'height': 800}).new_page()
    m.goto(U + 'membership/elite.html'); m.wait_for_timeout(300)
    ok(m.is_hidden('[data-sticky]'), 'sticky bar hidden while hero button visible')
    m.evaluate('window.scrollTo(0, 1500)'); m.wait_for_timeout(500); ok(m.is_visible('[data-sticky]'), 'sticky bar appears after hero button leaves view')
    m.evaluate('window.scrollTo(0, document.body.scrollHeight)'); m.wait_for_timeout(500); ok(m.is_hidden('[data-sticky]'), 'sticky bar hides near footer')
    # report demo
    pg.goto(U); pg.click('.chk >> nth=0'); ok('Roof line' in pg.inner_text('[data-report-detail]'), 'home report check shows detail')
    # keyboard
    pg.goto(U); pg.keyboard.press('Tab'); ok(pg.evaluate('document.activeElement.classList.contains("skip")'), 'skip link first in tab order')
    ok(not errs, f'no page errors {errs}')
    b.close()
# showPrices off: build into a temp copy and grep for $ amounts
import os, shutil, json
src = open('js/site-data.js').read()
open('js/site-data.js', 'w').write(src.replace('showPrices: true', 'showPrices: false'))
try:
    subprocess.run(['node', 'build.mjs'], check=True, capture_output=True)
    bad = []
    for root, _, files in os.walk('dist'):
        for f in files:
            if f.endswith('.html') and re.search(r'\$\d', open(os.path.join(root, f)).read()) and f != 'dashboard.html': bad.append(f)
    ok(not bad, f'showPrices false hides every price {bad}')
finally:
    open('js/site-data.js', 'w').write(src); subprocess.run(['node', 'build.mjs'], check=True, capture_output=True)
# static claims grep
bad = []
for root, _, files in os.walk('dist'):
    for f in files:
        if f.endswith(('.html', '.js')) and 'fonts' not in root:
            t = open(os.path.join(root, f)).read()
            for w in ['forensic', 'sovereign', 'immutable', 'institutional', 'premier', 'world-class', '©', '&copy;', 'FAA-certified', 'bonded', '24/7', 'Most members', 'Many members', 'groceries']:
                if w.lower() in t.lower(): bad.append((f, w))
ok(not bad, f'no banned words or unconfirmed claims {bad}')
for root, _, files in os.walk('dist'):
    for f in files:
        if f.endswith('.html'): 
            t = open(os.path.join(root, f)).read()
            if 'noindex' not in t: fails.append('noindex missing ' + f)
sys.exit(1 if fails else 0)
