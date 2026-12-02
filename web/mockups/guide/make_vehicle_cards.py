"""Builds web/mockups/guide/vehicle_cards.html: the two-sided vehicle cards (2026-12-02),
in the notebook frame (waypoint1.html's style)."""
import os, json, math

# ---- the paths on the fronts, simulated from each wiring (2026-12-02) ----
# A two-wheeled vehicle in the card's 128 square, a source at (96, 32), light falling off
# with distance. Two light sensors at the front (one, for Vehicle 1). The wiring sets the
# wheel speeds, as in Braitenberg: + more light, faster; - more light, slower;
# crossed or not. Not Val's real numbers: the shapes are the point.
LX, LY = 96, 32
def light(x, y, s=34.0):
    return 1.0 / (1.0 + ((x - LX) ** 2 + (y - LY) ** 2) / (s * s))
def run(kind, x, y, h, steps=900, dt=0.25):
    pts = []
    for i in range(steps):
        pts.append((x, y))
        fx, fy = math.cos(h), math.sin(h)
        lx, ly = fy, -fx                      # Val's left, with y pointing down the page
        sl = light(x + 6 * fx + 4 * lx, y + 6 * fy + 4 * ly)
        sr = light(x + 6 * fx - 4 * lx, y + 6 * fy - 4 * ly)
        wobble = 0.0
        if kind == '1':                       # one sensor, + to both: faster in the light
            vl = vr = 0.35 + 6.0 * light(x, y, 22)
            wobble = 0.03 * math.sin(i * 0.25)  # Braitenberg's friction: never quite straight
        elif kind == '1-':                    # one sensor, - to both: slower in the light, stops
            vl = vr = max(0.0, 1.5 - 2.1 * light(x, y, 22))
            wobble = 0.03 * math.sin(i * 0.25)
        elif kind == '2a':                    # + not crossed: the near wheel faster, turns away
            vl, vr = 0.5 + 6 * sl, 0.5 + 6 * sr
        elif kind == '2b':                    # + crossed: the far wheel faster, turns toward
            vl, vr = 0.5 + 6 * sr, 0.5 + 6 * sl
        elif kind == '3a':                    # - not crossed: turns toward, slows, stops
            vl, vr = max(0, 2.0 - 2.6 * sl), max(0, 2.0 - 2.6 * sr)
        else:                                 # 3b, - crossed: slows near, turns away
            vl, vr = max(0, 2.0 - 2.6 * sr), max(0, 2.0 - 2.6 * sl)
        v, w = (vl + vr) / 2, (vr - vl) / 8.0
        h += -w * dt + wobble
        x, y = x + v * fx * dt, y + v * fy * dt
        if not (-4 < x < 132 and -4 < y < 132):
            break
        if kind == '3b' and y > 108 and i > 50:   # leave room for the card's corner mark
            break
        if kind == '2b' and (x - LX) ** 2 + (y - LY) ** 2 < 11 ** 2:
            pts.append((x, y))
            break
    # trim a long stop (3a) to where it has stopped moving
    while len(pts) > 2 and math.dist(pts[-1], pts[-2]) < 0.02:
        pts.pop()
    return pts
STARTS = {'1': (4, 110, -0.70), '1-': (4, 116, -0.80), '2a': (10, 120, -0.84), '2b': (8, 118, -0.5), '3a': (8, 120, -0.45), '3b': (8, 118, -0.74)}
STOPS = {'2b', '3a', '1-'}
RUNS = {}
for k, (x, y, h) in STARTS.items():
    p = run(k, x, y, h)
    RUNS[k] = {'pts': [[round(a, 1), round(b, 1)] for a, b in p[::3]], 'tick': 7, 'stops': k in STOPS}
RUNS_JS = json.dumps(RUNS, separators=(',', ':'))
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'waypoint1.html')).read()
style = src[src.index('<style>'):src.index('</style>') + 8].replace("/* Layout: waypoint 1 as a notebook", "/* Layout: the vehicle cards, one spread (waypoint1.html's frame)")
page = open(os.path.join(HERE, 'vehicle_cards.tpl.html')).read().replace('{{STYLE}}', style).replace('{{RUNS}}', RUNS_JS)
open(os.path.join(HERE, 'vehicle_cards.html'), 'w').write(page)
print('ok', len(page))

# the print sheet: each card's front and back side by side, to cut, fold and glue
tpl = open(os.path.join(HERE, 'vehicle_cards.tpl.html')).read()
face_css = tpl[tpl.index('.face{'):tpl.index('.cardhint')]
card_js = tpl[tpl.index('// the source: anything'):tpl.index('function card(c, i)')]
sheet = open(os.path.join(HERE, 'vehicle_cards_print.tpl.html')).read().replace('{{FACECSS}}', face_css).replace('{{CARDJS}}', card_js.replace('{{RUNS}}', RUNS_JS))
open(os.path.join(HERE, 'vehicle_cards_print.html'), 'w').write(sheet)
print('ok print', len(sheet))
