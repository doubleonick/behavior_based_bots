# CRASH!, in big letters of cracked, crumbling rock, yellow (owner, 2026-12-09) (prologue spread 1)
import random, math
random.seed(11)
INK = '#2b2118'
H0, H1 = 22, 142            # letter top and baseline
# letters as polygons (outer, then holes), on a grid; x offsets added per letter
L = {
 'C': [[(70,0),(18,0),(0,22),(0,98),(18,120),(70,120),(70,92),(30,92),(28,28),(70,28)]],
 'R': [[(0,0),(56,0),(74,16),(74,50),(58,64),(80,120),(50,120),(34,70),(28,70),(28,120),(0,120)],
       [(28,24),(46,24),(48,34),(46,46),(28,46)]],
 'A': [[(26,0),(58,0),(86,120),(58,120),(52,94),(34,94),(28,120),(0,120)],
       [(38,72),(48,72),(43,40)]],
 'S': [[(72,0),(16,0),(0,16),(0,58),(14,70),(46,70),(46,92),(2,92),(2,120),(58,120),(74,104),(74,60),(60,48),(28,48),(28,28),(72,28)]],
 'H': [[(0,0),(28,0),(28,46),(52,46),(52,0),(80,0),(80,120),(52,120),(52,74),(28,74),(28,120),(0,120)]],
 '!': [[(4,0),(30,0),(24,84),(10,84)],[(6,96),(28,96),(28,120),(6,120)]],
}
def rough(poly, seg=9, amp=2.6):
    # break each edge into short pieces and nudge them: a chipped stone edge
    out = []
    n = len(poly)
    for i in range(n):
        (x0, y0), (x1, y1) = poly[i], poly[(i + 1) % n]
        L_ = math.hypot(x1 - x0, y1 - y0); k = max(1, int(L_ / seg))
        nx, ny = -(y1 - y0) / (L_ or 1), (x1 - x0) / (L_ or 1)
        for j in range(k):
            t = j / k; a = random.uniform(-amp, amp) if j else random.uniform(-1, 1)
            out.append((x0 + (x1 - x0) * t + nx * a, y0 + (y1 - y0) * t + ny * a))
    return out
def d(poly):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in poly) + ' Z'
parts, cracks, clips, crumbs = [], [], [], []
x = 14
widths = {'C': 70, 'R': 80, 'A': 86, 'S': 74, 'H': 80, '!': 32}
for idx, ch in enumerate('CRASH!'):
    tilt = random.uniform(-0.07, 0.07); dy = random.uniform(-5, 5)
    cx, cy = x + widths[ch] / 2, H0 + 60
    def place(p):
        px, py = p[0] + x, p[1] + H0 + dy
        return (cx + (px - cx) * math.cos(tilt) - (py - cy) * math.sin(tilt), cy + (px - cx) * math.sin(tilt) + (py - cy) * math.cos(tilt))
    polys = [rough([place(p) for p in poly]) for poly in L[ch]]
    pd = ' '.join(d(p) for p in polys)
    parts.append(pd)
    clips.append(f'<clipPath id="cl{idx}"><path d="{pd}" clip-rule="evenodd"/></clipPath>')
    # two or three cracks, zig-zagging down through the letter
    for c in range(random.choice([2, 3])):
        px, py = x + random.uniform(6, widths[ch] - 6), H0 - 4
        pts = [(px, py)]
        while py < H1 + 4:
            py += random.uniform(10, 22); px += random.uniform(-12, 12)
            pts.append((px, py))
            if random.random() < 0.25:   # a little branch
                bx, by = px + random.choice([-1, 1]) * random.uniform(8, 16), py + random.uniform(4, 12)
                cracks.append((idx, [(px, py), (bx, by)], 1.3))
        cracks.append((idx, [place((p[0] - x, p[1] - H0)) for p in pts], 2.0))
    x += widths[ch] + 12
W = x + 6
# crumbs: chips fallen from the bottoms of the letters
for k in range(14):
    cx_, cy_ = random.uniform(20, W - 30), H1 + random.uniform(10, 26)
    r = random.uniform(3, 7)
    crumbs.append(d(rough([(cx_ + r * math.cos(a), cy_ + r * math.sin(a)) for a in [0, 1.3, 2.4, 3.6, 4.9]], seg=50, amp=1.5)))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} 178" width="{W:.0f}" height="178">
<defs>
<linearGradient id="stone" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset=".55" stop-color="#f4c22b"/><stop offset="1" stop-color="#c98d12"/></linearGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.13  0 0 0 0 0.09  0 0 0 0.55 -0.12" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in" result="gi"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge></filter>
{''.join(clips)}
</defs>
<g fill="url(#stone)" fill-rule="evenodd" filter="url(#grain)">{''.join(f'<path d="{p}"/>' for p in parts)}</g>
<g fill="none" stroke="{INK}" stroke-linecap="round" stroke-linejoin="round">
{''.join(f'<path clip-path="url(#cl{i})" d="M' + ' L'.join(f'{a:.1f} {b:.1f}' for a, b in pts) + f'" stroke-width="{w}"/>' for i, pts, w in cracks)}
</g>
<g fill="none" stroke="{INK}" stroke-width="2.6" stroke-linejoin="round" fill-rule="evenodd">{''.join(f'<path d="{p}"/>' for p in parts)}</g>
<g fill="#e0a92a" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round">{''.join(f'<path d="{c}"/>' for c in crumbs)}</g>
</svg>'''
open('crash.svg', 'w').write(svg)
print('W', W)
