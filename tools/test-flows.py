"""Form and dashboard behaviour checks. Serves dist/ on :4175."""
import threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message = lambda *a, **k: None
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory='dist')
H.log_message = lambda *a, **k: None
socketserver.TCPServer.allow_reuse_address = True
threading.Thread(target=socketserver.TCPServer(('', 4175), H).serve_forever, daemon=True).start()
U = 'http://localhost:4175/'
ok = lambda c, m: print(('PASS ' if c else 'FAIL ') + m)
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(U + 'apply.html')
    ok(not pg.is_visible('[data-back]'), 'Back hidden on step 1')
    pg.click('[data-next]'); ok(pg.is_visible('#name-err'), 'empty name shows error')
    pg.fill('#name', 'Test Person'); pg.fill('#email', 'bad'); pg.click('[data-next]')
    ok(pg.is_visible('#email-err'), 'invalid email blocked')
    pg.fill('#email', 'a@b.co'); pg.click('[data-next]')
    pg.fill('#location', 'Wayzata'); pg.select_option('#size', index=2); pg.check('input[name=type][value="Lake home"]', force=True); pg.click('[data-next]')
    pg.reload(); ok('step 3 of 5' in pg.inner_text('[data-step-label]').lower(), 'refresh restores progress to step 3')
    ok(pg.input_value('#name') == 'Test Person', 'refresh restores field values')
    pg.check('input[name=tier]:nth-of-type(1)', force=True) if False else pg.locator('input[name=tier]').nth(1).check(force=True); pg.click('[data-next]')
    pg.locator('input[name=start]').first.check(force=True); pg.click('[data-next]')
    ok('Wayzata' in pg.inner_text('[data-review]'), 'review shows answers')
    pg.click('[data-next]'); pg.wait_for_selector('[data-confirm]:not([hidden])')
    ok('Test' in pg.inner_text('[data-confirm]'), 'confirmation shown')
    pg.goto(U + 'dashboard.html'); ok('Test Person' in pg.inner_text('[data-rows]'), 'submission appears on dashboard')
    a0 = pg.inner_text('[data-funnel] .row:nth-child(3) .num')
    pg.locator('[data-rows] select').first.select_option('Consulted')
    a1 = pg.inner_text('[data-funnel] .row:nth-child(3) .num'); ok(int(a1) == int(a0) + 1, f'stage change updates funnel {a0}->{a1}')
    pg.click('[data-reset]'); ok('Test Person' not in pg.inner_text('[data-rows]') and 'Sample household A' in pg.inner_text('[data-rows]'), 'reset clears only submissions')
    pg.goto(U + 'apply.html?state=full'); ok(pg.is_visible('[data-waitlist]'), '?state=full waitlist shown')
    ok(not errs, f'no page errors {errs}')
    # keyboard: tab reaches skip link first
    pg.goto(U); pg.keyboard.press('Tab'); ok(pg.evaluate('document.activeElement.classList.contains("skip")'), 'skip link first in tab order')
    b.close()
