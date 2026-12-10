#!/usr/bin/env python3
"""Generates the placeholder SVG illustrations in assets/img/.
Run: python3 tools/make-scenes.py  (writes into ../assets/img)
All scenes are original, hand-composed from simple shapes. They are placeholders
until AI-directed images or real photography replace them."""
import random, os, math

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'img')
os.makedirs(OUT, exist_ok=True)


def pine(x, base, h, w, tiers=6):
    """One pine silhouette as a path string (overlapping triangles + trunk)."""
    top = base - h
    step = h / (tiers + 0.6)
    d = []
    for i in range(tiers):
        apex_y = top + i * step * 0.82
        bot_y = top + (i + 1) * step * 1.02 + step * 0.35
        half = w * (0.30 + 0.70 * (i + 1) / tiers) / 2
        d.append(f"M{x:.1f} {apex_y:.1f}L{x + half:.1f} {bot_y:.1f}L{x - half:.1f} {bot_y:.1f}Z")
    tw = max(w * 0.06, 1.5)
    d.append(f"M{x - tw:.1f} {base - step * 0.4:.1f}h{tw * 2:.1f}v{step * 0.5:.1f}h{-tw * 2:.1f}Z")
    return "".join(d)


def tree_row(rng, x0, x1, base, hmin, hmax, density=14, wr=(0.34, 0.46)):
    parts = []
    x = x0
    while x < x1:
        h = rng.uniform(hmin, hmax)
        parts.append(pine(x, base, h, h * rng.uniform(*wr)))
        x += rng.uniform(density * 0.6, density * 1.4)
    return "".join(parts)


def window_glow(x, y, w, h, op=1):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#F3C77E" opacity="{op}"/>'


def hero(path='hero-lake-dusk.svg'):
    rng = random.Random(11)
    W, H, hz = 1600, 900, 560
    s = []
    s.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a lake house at dusk with warm lit windows across still water">')
    s.append('''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c171c"/><stop offset=".42" stop-color="#22404c"/><stop offset=".78" stop-color="#6f7f80"/><stop offset="1" stop-color="#d3b68a"/></linearGradient>
<linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b9a96"/><stop offset=".12" stop-color="#46606a"/><stop offset=".55" stop-color="#1a303a"/><stop offset="1" stop-color="#091317"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F6CF8A" stop-opacity=".55"/><stop offset="1" stop-color="#F6CF8A" stop-opacity="0"/></radialGradient>
<radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F0C98C" stop-opacity=".7"/><stop offset="1" stop-color="#F0C98C" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".46" r=".78"><stop offset=".55" stop-color="#050a0c" stop-opacity="0"/><stop offset="1" stop-color="#050a0c" stop-opacity=".62"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="rmask"><rect x="0" y="560" width="1600" height="340" fill="url(#fade)"/></mask>
<filter id="blur"><feGaussianBlur stdDeviation="2.6"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="22"/></filter>
</defs>''')
    s.append(f'<rect width="{W}" height="{hz}" fill="url(#sky)"/>')
    s.append(f'<ellipse cx="1060" cy="{hz - 10}" rx="620" ry="180" fill="url(#sun)"/>')
    for _ in range(46):
        sx, sy = rng.uniform(0, W), rng.uniform(0, 280)
        s.append(f'<circle cx="{sx:.0f}" cy="{sy:.0f}" r="{rng.uniform(.5, 1.3):.1f}" fill="#E9E4D8" opacity="{rng.uniform(.25, .7):.2f}"/>')
    # far ridges
    s.append(f'<path d="M0 {hz - 22} C160 {hz - 78} 330 {hz - 40} 520 {hz - 66} S900 {hz - 30} 1160 {hz - 62} S1480 {hz - 40} 1600 {hz - 58} L1600 {hz} L0 {hz}Z" fill="#26434c" opacity=".85"/>')
    s.append(f'<path d="M0 {hz - 8} C220 {hz - 40} 420 {hz - 18} 700 {hz - 34} S1220 {hz - 16} 1600 {hz - 38} L1600 {hz} L0 {hz}Z" fill="#1a3239"/>')
    # lake
    s.append(f'<rect y="{hz}" width="{W}" height="{H - hz}" fill="url(#lake)"/>')
    # distant tree line behind the house
    treeline = tree_row(rng, -20, W + 20, hz + 2, 60, 150, density=13)
    s.append(f'<path d="{treeline}" fill="#0f2024"/>')
    # house group (built once, reused for reflection)
    house = []
    house.append('<ellipse cx="1090" cy="520" rx="260" ry="120" fill="url(#glow)"/>')
    house.append('<path d="M900 470 L1090 408 L1280 470 L1280 478 L900 478Z" fill="#0b1417"/>')  # main roof
    house.append('<rect x="930" y="478" width="320" height="82" fill="#101c20"/>')  # main volume
    house.append('<path d="M760 514 L900 486 L900 520 L760 530Z" fill="#0b1417"/>')  # wing roof
    house.append('<rect x="780" y="522" width="150" height="38" fill="#0f1b1f"/>')  # wing
    house.append('<rect x="1180" y="434" width="16" height="44" fill="#0b1417"/>')  # chimney
    house.append('<rect x="1262" y="500" width="88" height="60" fill="#0d181c"/>')  # garage / studio
    house.append('<path d="M1252 500 L1306 482 L1360 500Z" fill="#0a1316"/>')
    # windows, warm light
    for i in range(6):
        house.append(window_glow(944 + i * 49, 496, 34, 44, .96 if i != 3 else .8))
    for i in range(3):
        house.append(window_glow(796 + i * 42, 534, 30, 20, .9))
    house.append(window_glow(1278, 516, 22, 30, .85))
    house.append(window_glow(1312, 516, 22, 30, .6))
    house.append('<rect x="1090" y="440" width="26" height="30" fill="#F3C77E" opacity=".8"/>')  # gable window
    # dock
    house.append('<rect x="1000" y="556" width="220" height="5" fill="#0a1316"/>')
    house.append('<rect x="1204" y="548" width="3" height="14" fill="#0a1316"/><rect x="1130" y="548" width="3" height="14" fill="#0a1316"/>')
    s.append('<g id="house">' + "".join(house) + '</g>')
    # reflection
    s.append('<g mask="url(#rmask)" opacity=".5" filter="url(#blur)"><g transform="translate(0 1120) scale(1 -1)">'
             f'<path d="{treeline}" fill="#0f2024" transform="translate(0 0)"/>' + "".join(house) + '</g></g>')
    # light streaks on water
    for i in range(34):
        y = hz + 14 + i * 9.5 + rng.uniform(-3, 3)
        x = rng.uniform(200, 1500)
        w = rng.uniform(60, 340) * (1 + i / 34)
        s.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="1.3" fill="#E9D4AE" opacity="{rng.uniform(.03, .1):.2f}"/>')
    # mist
    s.append(f'<ellipse cx="800" cy="{hz + 4}" rx="900" ry="26" fill="#cfd5d0" opacity=".16" filter="url(#soft)"/>')
    # foreground pines
    left = tree_row(rng, 10, 420, H + 40, 470, 860, density=46, wr=(0.30, 0.40))
    right = tree_row(rng, 1350, 1640, H + 40, 380, 700, density=44, wr=(0.30, 0.40))
    s.append(f'<path d="{left}" fill="#070e10"/><path d="{right}" fill="#070e10"/>')
    s.append(f'<path d="{tree_row(rng, 0, 260, H + 40, 250, 420, density=30)}" fill="#0a1417"/>')
    s.append(f'<rect width="{W}" height="{H}" fill="url(#vig)"/>')
    s.append('</svg>')
    open(os.path.join(OUT, path), 'w').write("\n".join(s))


def estate(path='estate-dusk.svg'):
    rng = random.Random(7)
    W, H, hz = 1200, 900, 600
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a large estate home at dusk with lit windows and mature trees">']
    s.append('''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16242b"/><stop offset=".55" stop-color="#4b5f66"/><stop offset="1" stop-color="#d9bf97"/></linearGradient>
<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27382f"/><stop offset="1" stop-color="#0f1a16"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F6CF8A" stop-opacity=".5"/><stop offset="1" stop-color="#F6CF8A" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#050a0c" stop-opacity="0"/><stop offset="1" stop-color="#050a0c" stop-opacity=".55"/></radialGradient>
</defs>''')
    s.append(f'<rect width="{W}" height="{hz}" fill="url(#sky)"/>')
    for _ in range(26):
        s.append(f'<circle cx="{rng.uniform(0, W):.0f}" cy="{rng.uniform(0, 220):.0f}" r="{rng.uniform(.5, 1.2):.1f}" fill="#EDE8DC" opacity="{rng.uniform(.2, .6):.2f}"/>')
    s.append(f'<rect y="{hz}" width="{W}" height="{H - hz}" fill="url(#lawn)"/>')
    # back tree masses
    for _ in range(14):
        cx, r = rng.uniform(-40, W + 40), rng.uniform(70, 150)
        s.append(f'<ellipse cx="{cx:.0f}" cy="{hz - r * .4:.0f}" rx="{r:.0f}" ry="{r * .85:.0f}" fill="#16282a"/>')
    # house
    h = ['<ellipse cx="600" cy="540" rx="420" ry="150" fill="url(#glow)"/>']
    h.append('<rect x="330" y="470" width="540" height="130" fill="#0f1a1d"/>')
    h.append('<path d="M310 470 L600 372 L890 470Z" fill="#0a1316"/>')
    h.append('<rect x="250" y="500" width="100" height="100" fill="#0d171a"/><path d="M236 500 L300 456 L364 500Z" fill="#0a1316"/>')
    h.append('<rect x="850" y="500" width="110" height="100" fill="#0d171a"/><path d="M836 500 L905 452 L974 500Z" fill="#0a1316"/>')
    h.append('<rect x="560" y="404" width="80" height="66" fill="#0f1a1d"/><path d="M548 404 L600 360 L652 404Z" fill="#0a1316"/>')
    h.append('<rect x="760" y="396" width="20" height="60" fill="#0a1316"/>')
    for r_ in range(2):
        for i in range(7):
            if i == 3 and r_ == 1:
                continue
            h.append(window_glow(366 + i * 70, 492 + r_ * 54, 34, 36, .92 if (i + r_) % 3 else .7))
    h.append(window_glow(582, 420, 36, 34, .9))
    h.append(window_glow(270, 524, 28, 40, .85)); h.append(window_glow(306, 524, 28, 40, .6))
    h.append(window_glow(872, 524, 28, 40, .85)); h.append(window_glow(910, 524, 28, 40, .85))
    h.append('<rect x="580" y="540" width="40" height="60" fill="#F3C77E" opacity=".8"/>')  # door light
    s.append("".join(h))
    # drive, lamps and hedge
    s.append(f'<path d="M570 {H} L630 {H} L612 {hz} L588 {hz}Z" fill="#1d2b27"/>')
    for lx in (520, 680):
        s.append(f'<rect x="{lx}" y="618" width="3" height="40" fill="#0a1316"/><circle cx="{lx + 1.5}" cy="616" r="5" fill="#F3C77E"/><circle cx="{lx + 1.5}" cy="616" r="22" fill="url(#glow)"/>')
    s.append('<rect x="0" y="596" width="1200" height="14" fill="#0e1a16" opacity=".9"/>')
    # foreground trees
    for cx, cy, r in [(110, 520, 170), (1100, 500, 190), (30, 700, 140), (1190, 720, 150)]:
        s.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r * .92:.0f}" fill="#0a1214"/><rect x="{cx - 8}" y="{cy}" width="16" height="{H - cy}" fill="#070d0f"/>')
    s.append(f'<rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    open(os.path.join(OUT, path), 'w').write("\n".join(s))


def winter(path='lake-winter.svg'):
    rng = random.Random(23)
    W, H, hz = 1200, 900, 470
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a frozen northern lake in winter with snowy pines and a lit house on the far shore">']
    s.append('''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb3bb"/><stop offset=".7" stop-color="#d7dedd"/><stop offset="1" stop-color="#efe9dd"/></linearGradient>
<linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9e0e0"/><stop offset="1" stop-color="#aebdc3"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F6CF8A" stop-opacity=".6"/><stop offset="1" stop-color="#F6CF8A" stop-opacity="0"/></radialGradient>
</defs>''')
    s.append(f'<rect width="{W}" height="{hz}" fill="url(#sky)"/>')
    s.append(f'<path d="M0 {hz - 30} C200 {hz - 70} 420 {hz - 36} 640 {hz - 58} S1040 {hz - 30} 1200 {hz - 50} L1200 {hz}L0 {hz}Z" fill="#b9c6c8"/>')
    s.append(f'<rect y="{hz}" width="{W}" height="{H - hz}" fill="url(#ice)"/>')
    s.append(f'<path d="{tree_row(rng, -10, 1210, hz + 2, 50, 120, density=12)}" fill="#3b4f4d"/>')
    s.append('<ellipse cx="640" cy="440" rx="200" ry="70" fill="url(#glow)"/>')
    s.append('<path d="M560 420 L650 384 L740 420Z" fill="#f4f1ea"/><rect x="570" y="420" width="160" height="50" fill="#2a3a3c"/>')
    for i in range(4):
        s.append(window_glow(584 + i * 36, 432, 24, 26, .95))
    s.append(f'<path d="M0 {hz + 40} L1200 {hz + 8} L1200 {hz + 14} L0 {hz + 48}Z" fill="#ffffff" opacity=".35"/>')
    for _ in range(26):
        y = hz + rng.uniform(20, 380)
        s.append(f'<rect x="{rng.uniform(0, 1100):.0f}" y="{y:.0f}" width="{rng.uniform(40, 220):.0f}" height="1.3" fill="#fff" opacity="{rng.uniform(.15, .4):.2f}"/>')
    # snowy foreground pines: dark with pale tops
    for (x0, x1, hmin, hmax) in [(0, 300, 520, 820), (930, 1230, 430, 720)]:
        body = tree_row(rng, x0, x1, H + 40, hmin, hmax, density=50, wr=(0.32, 0.42))
        s.append(f'<path d="{body}" fill="#24363a"/>')
        s.append(f'<path d="{body}" fill="#eef1ee" opacity=".38" transform="translate(0 -6)"/>')
        s.append(f'<path d="{body}" fill="#24363a" transform="translate(0 4)"/>')
    s.append(f'<path d="M0 {H - 60} C300 {H - 100} 700 {H - 80} 1200 {H - 120} L1200 {H} L0 {H}Z" fill="#f2f2ee"/></svg>')
    open(os.path.join(OUT, path), 'w').write("\n".join(s))


def portrait(path='portrait-placeholder.svg'):
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait placeholder">',
         '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3DFD6"/><stop offset="1" stop-color="#BFC6C1"/></linearGradient></defs>',
         '<rect width="800" height="1000" fill="url(#g)"/>',
         '<path d="M400 330 L416 392 L478 408 L416 424 L400 486 L384 424 L322 408 L384 392Z" fill="#14231F" opacity=".85"/>',
         '<text x="400" y="640" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#14231F" opacity=".7">Portrait placeholder</text></svg>']
    open(os.path.join(OUT, path), 'w').write("\n".join(s))


if __name__ == '__main__':
    hero(); estate(); winter(); portrait()
    print('scenes written to', os.path.abspath(OUT))
