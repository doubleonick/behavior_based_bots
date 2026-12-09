# Spread 3's picture (owner, 2026-12-09): a person with a thought bubble; in it a cell (no
# face; organelles); the cell's own thought bubble holds only the sun. Drawn here in the
# owner's pen weight, then washed and traced as the other prologue pictures.
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, '.')
from tosvg import svg, paint
random.seed(9)
W, H = 1240, 1180
ink = Image.new('L', (W, H), 255); g = ImageDraw.Draw(ink)
wash = {}   # name -> PIL mask
def masks(name):
    if name not in wash: wash[name] = Image.new('L', (W, H), 0)
    return ImageDraw.Draw(wash[name])
def wob(n, amp):
    # a smooth wobble, the hand's
    ph = [random.uniform(0, 6.3) for _ in range(3)]
    return lambda t: amp * (0.6 * math.sin(2 * math.pi * 2 * t + ph[0]) + 0.3 * math.sin(2 * math.pi * 5 * t + ph[1]) + 0.15 * math.sin(2 * math.pi * 9 * t + ph[2]))
def ellipse(cx, cy, rx, ry, rot=0, amp=3, w=6, a0=0, a1=360, fillname=None, close=True):
    f = wob(0, amp); pts = []
    n = max(24, int((rx + ry) * abs(a1 - a0) / 360 * 0.9))
    for k in range(n + 1):
        t = k / n; a = math.radians(a0 + (a1 - a0) * t)
        r = 1 + f(t) / max(rx, ry)
        x, y = rx * r * math.cos(a), ry * r * math.sin(a)
        pts.append((cx + x * math.cos(rot) - y * math.sin(rot), cy + x * math.sin(rot) + y * math.cos(rot)))
    if fillname: masks(fillname).polygon(pts, fill=255)
    g.line(pts, fill=0, width=w, joint='curve')
    return pts
def line(pts, w=6, amp=2):
    f = wob(0, amp); out = []
    for i in range(len(pts) - 1):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]; L = math.hypot(x1 - x0, y1 - y0); n = max(2, int(L / 8))
        nx, ny = -(y1 - y0) / L, (x1 - x0) / L
        for k in range(n + (i == len(pts) - 2)):
            t = k / n; o = f((i + t) / len(pts))
            out.append((x0 + (x1 - x0) * t + nx * o, y0 + (y1 - y0) * t + ny * o))
    g.line(out, fill=0, width=w, joint='curve')
def curve(p0, c, p1, w=6, amp=1.5):
    pts = [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]) for t in np.linspace(0, 1, 30)]
    line(pts, w, amp)
def dot(x, y, r):
    g.ellipse((x - r, y - r, x + r, y + r), fill=0)
def cloud(cx, cy, rx, ry, bumps, fillname):
    # a thought cloud: scallops round an ellipse
    pts = []
    for k in range(bumps):
        a0 = 2 * math.pi * k / bumps; a1 = 2 * math.pi * (k + 1) / bumps
        p0 = (cx + rx * math.cos(a0), cy + ry * math.sin(a0)); p1 = (cx + rx * math.cos(a1), cy + ry * math.sin(a1))
        am = (a0 + a1) / 2; bulge = 1.22 + random.uniform(-0.04, 0.05)
        c = (cx + rx * bulge * math.cos(am), cy + ry * bulge * math.sin(am))
        seg = [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]) for t in np.linspace(0, 1, 16)]
        pts += seg
    masks(fillname).polygon(pts, fill=255)
    g.line(pts + [pts[0]], fill=0, width=6, joint='curve')

# ---- the person, thinking: chin on a fist, eyes up toward the bubble ----
ellipse(330, 770, 118, 134, amp=3, fillname='skin')                 # the head
ellipse(208, 785, 16, 30, amp=1, a0=90, a1=270)                     # ears
ellipse(452, 785, 16, 30, amp=1, a0=-90, a1=90)
for x0, x1, c in [(225, 300, (250, 600)), (280, 370, (330, 590)), (340, 430, (410, 610))]:
    curve((x0, 665), c, (x1, 652), w=6)                             # a few strokes of hair
curve((250, 690), (300, 650), (360, 680), w=5)
ellipse(286, 748, 22, 27, amp=1.2, fillname='eye'); ellipse(380, 744, 22, 27, amp=1.2, fillname='eye')
dot(296, 734, 10); dot(390, 730, 10)                                # looking up and to the right
curve((258, 700), (285, 688), (312, 700), w=5)                      # eyebrows, one raised
curve((352, 688), (382, 668), (410, 686), w=5)
curve((334, 770), (350, 805), (330, 815), w=5)                      # nose
curve((300, 852), (335, 860), (368, 846), w=5)                      # mouth: hmm
line([(292, 900), (288, 960)]); line([(372, 902), (378, 940)])      # neck
curve((288, 960), (180, 975), (120, 1040)); line([(120, 1040), (95, 1170)])   # shoulders
curve((440, 965), (520, 985), (560, 1050)); line([(560, 1050), (590, 1170)])
# the hand under the chin: a fist, the thumb along the jaw, the arm going down
ellipse(392, 920, 58, 40, rot=-0.25, amp=2, fillname='skin')
for k in range(3):
    curve((352 + k * 22, 935 + k * 4), (345 + k * 22, 950 + k * 4), (362 + k * 22, 958 + k * 3), w=4)
curve((345, 905), (360, 880), (400, 878), w=5)
line([(370, 955), (420, 1170)]); line([(445, 945), (500, 1170)])

# ---- what the person imagines ----
for x, y, r in [(478, 650, 14), (528, 598, 21), (592, 538, 30)]:
    ellipse(x, y, r, r, amp=1, fillname='bubble')
cloud(800, 360, 270, 205, 13, 'bubble')
# a cell: a soft round wall, a nucleus, and the pieces a cell holds
ellipse(778, 380, 152, 140, amp=4, fillname='cell'); ellipse(778, 380, 140, 128, amp=3)
ellipse(750, 385, 50, 46, amp=2, fillname='nucleus'); ellipse(750, 385, 42, 38, amp=1.5)
dot(762, 372, 13)                                                    # the nucleolus
for x, y in [(735, 400), (748, 412), (728, 380)]:
    dot(x, y, 3)
for r in (66, 80):                                                   # folds round the nucleus
    ellipse(750, 385, r, r * 0.95, amp=5, a0=110, a1=250, w=4)
for cx_, cy_, rot in [(860, 300, 0.5), (850, 465, -0.35), (680, 300, -0.9)]:   # mitochondria
    pts = ellipse(cx_, cy_, 36, 17, rot=rot, amp=1, fillname='mito')
    zz = [(cx_ + (u * math.cos(rot) - v * math.sin(rot)), cy_ + (u * math.sin(rot) + v * math.cos(rot))) for u, v in [(-26, 0), (-18, -9), (-10, 9), (-2, -9), (6, 9), (14, -9), (22, 6), (27, 0)]]
    line(zz, w=4, amp=0.5)
for x, y, r in [(690, 455, 11), (885, 385, 9), (815, 270, 8), (660, 380, 8), (900, 430, 7)]:   # vesicles
    ellipse(x, y, r, r, amp=0.5, w=4)
for k in range(26):                                                  # ribosomes
    a = random.uniform(0, 2 * math.pi); r = random.uniform(70, 125)
    x, y = 778 + r * math.cos(a), 380 + r * 0.9 * math.sin(a)
    if math.hypot(x - 750, y - 385) > 90:
        dot(x, y, 3.5)
# what the cell "imagines": only the sun
for x, y, r in [(918, 262, 8), (950, 222, 12), (990, 178, 16)]:
    ellipse(x, y, r, r, amp=0.6, w=5, fillname='bubble2')
cloud(1090, 105, 92, 70, 9, 'bubble2')
ellipse(1090, 108, 27, 27, amp=1, fillname='sun')
for k in range(10):
    a = 2 * math.pi * k / 10 + 0.2
    line([(1090 + 36 * math.cos(a), 108 + 36 * math.sin(a)), (1090 + 52 * math.cos(a), 108 + 52 * math.sin(a))], w=5, amp=0.3)

m = np.asarray(ink) < 128
A = lambda n: np.asarray(wash.get(n, Image.new('L', (W, H), 0))) > 0
w = paint(m.shape, [(A('bubble') | A('bubble2'), (248, 244, 232), 0.55), (A('skin'), (236, 196, 160), 0.75), (A('eye'), (255, 255, 250), 0.9),
                    (A('cell'), (196, 222, 170), 0.85), (A('nucleus'), (150, 160, 200), 0.75), (A('mito'), (230, 150, 110), 0.8), (A('sun'), (245, 200, 70), 0.95)])
print('thinker', svg('thinker.svg', m, w))
