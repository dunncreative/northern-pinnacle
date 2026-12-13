"""Screenshot every built page. Usage: python3 tools/shots.py 375,1280  (serves dist/ on :4173)"""
import sys, threading, http.server, socketserver, functools, os
from playwright.sync_api import sync_playwright
os.makedirs('/tmp/shots', exist_ok=True)
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory='dist')
H.log_message = lambda *a, **k: None
http.server.SimpleHTTPRequestHandler.log_message = lambda *a, **k: None
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(('', 4173), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
pages = ['index','membership','membership/core','membership/elite','membership/pinnacle','membership/add-ons','how-it-works','sample-report','areas','about','faq','contact','apply','thank-you','dashboard','privacy','404']
widths = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '375,1280').split(',')]
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in widths:
        ctx = b.new_context(viewport={'width': w, 'height': 900}); pg = ctx.new_page(); errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for n in pages:
            pg.goto(f'http://localhost:4173/{n}.html')
            pg.evaluate("document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in'))")
            pg.wait_for_timeout(300)
            ov = pg.evaluate('document.documentElement.scrollWidth>innerWidth+1')
            pg.screenshot(path=f'/tmp/shots/{n.replace("/","_")}-{w}.png', full_page=True)
            print(w, n, 'OVERFLOW' if ov else 'ok')
        if errs: print('ERRORS', errs)
        ctx.close()
    b.close()
