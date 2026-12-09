import numpy as np, sys
sys.path.insert(0, '.')
from PIL import Image
from scipy import ndimage as ndi
from tosvg import svg, paint, sphere
def load(n): return np.asarray(Image.open(f'm_{n}.png')) < 128
def regions(m, it=4):
    closed = ndi.binary_dilation(m, iterations=it)
    lab, k = ndi.label(~closed); return lab
def fit(xs, ys):
    A = np.c_[2 * xs, 2 * ys, np.ones(len(xs))]; c = np.linalg.lstsq(A, xs ** 2 + ys ** 2, rcond=None)[0]
    return c[0], c[1], np.sqrt(c[2] + c[0] ** 2 + c[1] ** 2)
def disc(shape, cx, cy, r):
    yy, xx = np.mgrid[0:shape[0], 0:shape[1]]; return np.hypot(xx - cx, yy - cy) < r
GREY, ROCK, GLOW, MAGMA, LAND, MOON = (150, 144, 134), (128, 120, 108), (232, 118, 44), (214, 98, 46), (136, 122, 100), (186, 182, 172)

# rock (owner, 2026-12-09: "rocky, less smooth and shiny"): a bumpy, cratered height field lit from
# the upper left, matte (no shine), and mottled light and dark
def rocky(shape, cx, cy, r, col, seed, craters=0):
    g = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:shape[0], 0:shape[1]]
    def noise(s):
        n = ndi.gaussian_filter(g.standard_normal(shape), s); return n / n.std()
    h = 0.55 * noise(r * 0.10) + 0.35 * noise(r * 0.035) + 0.2 * noise(4)
    for _ in range(craters):                       # bowls with a raised rim, more small than big
        a, d = g.uniform(0, 2 * np.pi), r * np.sqrt(g.uniform(0, 0.85))
        kx, ky, kr = cx + d * np.cos(a), cy + d * np.sin(a), r * g.uniform(0.04, 0.16) ** 1.2 * 2.2
        q = np.hypot(xx - kx, yy - ky) / kr
        h += np.where(q < 1, -2.2 * (1 - q ** 2), 0) + 1.2 * np.exp(-((q - 1) / 0.22) ** 2)
    gy, gx = np.gradient(h)
    nx, ny = (xx - cx) / r, (yy - cy) / r
    nz = np.sqrt(np.clip(1 - nx ** 2 - ny ** 2, 0, 1))
    k = r * 0.012
    bx, by, bz = nx - k * gx, ny - k * gy, nz
    L_ = np.array((-0.55, -0.6, 0.58)); L_ = L_ / np.linalg.norm(L_)
    lam = np.clip((bx * L_[0] + by * L_[1] + bz * L_[2]) / np.sqrt(bx ** 2 + by ** 2 + bz ** 2), 0, 1)
    f = 0.32 + 0.8 * lam                                          # matte: no highlight
    f *= 1 + 0.16 * noise(r * 0.06) + 0.07 * noise(3)               # light and dark patches, grain
    return np.clip(np.array(col, float)[None, None, :] * f[..., None], 0, 255)
# 1. the crash: two grey worlds, glowing in the cracks
m = load('collision'); lab = regions(m)
whole = ndi.binary_fill_holes(ndi.binary_closing(m | (lab == 2), iterations=14))
inside = ndi.binary_erosion(whole, iterations=2)
open_ = ndi.binary_dilation(lab == 2, iterations=4)
cracks = ndi.binary_erosion(whole, iterations=10) & ~open_      # the cracks' insides (and their lines)
glow = ndi.binary_dilation(cracks, iterations=6)
# the two worlds as balls, lit from the upper left; the smaller one in front
BIG, SMALL = (662, 541, 502), (365, 1027, 335)
yy_, xx_ = np.mgrid[0:m.shape[0], 0:m.shape[1]]
in_small = np.hypot(xx_ - SMALL[0], yy_ - SMALL[1]) < SMALL[2]
rock = np.where(in_small[..., None], rocky(m.shape, *SMALL, GREY, 11, 14), rocky(m.shape, *BIG, GREY, 12, 22))
w = paint(m.shape, [(inside, rock, 0.95), (glow, GLOW, 0.95)])
print('collision', svg('collision.svg', m, w))
# 2. after the crash: a molten Earth with its first rough land, and the Moon
m = load('earth')
l0, n0 = ndi.label(m); s0 = ndi.sum(m, l0, range(1, n0 + 1)); m = np.isin(l0, 1 + np.where(s0 > 400)[0])   # no stray scraps
lab = regions(m, 7)
ys, xs = np.nonzero(m)
e = (ys > 560) & ~((xs > 190) & (xs < 920) & (ys > 690) & (ys < 1360))
ex, ey, er = fit(xs[e].astype(float), ys[e].astype(float))
mo = (ys < 620) & (xs > 950)
mx, my, mr = fit(xs[mo].astype(float), ys[mo].astype(float))
yy_, xx_ = np.mgrid[0:m.shape[0], 0:m.shape[1]]
coast = m & (np.hypot(xx_ - ex, yy_ - ey) < er - 30)         # the land's outline: the ink well inside the Earth
lc, nc = ndi.label(coast); sc = ndi.sum(coast, lc, range(1, nc + 1)); coast = np.isin(lc, 1 + np.where(sc > 1500)[0])
# the land: its outline seen from its middle, angle by angle (the pen line has a gap)
cy_, cx_ = [v.mean() for v in np.nonzero(coast)]
cy_, cx_ = cy_ + 40, cx_
ys_, xs_ = np.nonzero(coast)
ang = np.degrees(np.arctan2(ys_ - cy_, xs_ - cx_)) % 360; rad = np.hypot(xs_ - cx_, ys_ - cy_)
rr = np.full(360, np.nan)
for b in range(360):
    sel = (ang >= b) & (ang < b + 1)
    if sel.any(): rr[b] = np.median(rad[sel])
ok = ~np.isnan(rr); bins = np.arange(360)
rr = np.interp(bins, bins[ok], rr[ok], period=360)
from PIL import ImageDraw
li = Image.new('L', (m.shape[1], m.shape[0]), 0)
ImageDraw.Draw(li).polygon([(cx_ + r * np.cos(np.radians(b + .5)), cy_ + r * np.sin(np.radians(b + .5))) for b, r in zip(bins, rr)], fill=255)
land = np.asarray(li) > 0
assert land.mean() < 0.3, land.mean()
print('earth', round(ex), round(ey), round(er), 'moon', round(mx), round(my), round(mr))
# the young Earth (owner, 2026-12-09: more rust; a mix of greys and glowing molten yellow and orange):
# a cooling crust of greys and rust, cracked by glowing veins; the first land is cooler, fewer veins.
# Shaded as a ball, but the molten veins glow by themselves, so they stay bright on the dark side
def molten(shape, cx, cy, r, cool, seed):
    g = np.random.default_rng(seed)
    n1 = ndi.gaussian_filter(g.standard_normal(shape), 34); n1 = (n1 - n1.min()) / np.ptp(n1)
    n2 = ndi.gaussian_filter(g.standard_normal(shape), 30); n2 = (n2 - n2.mean()) / n2.std()
    n3 = ndi.gaussian_filter(g.standard_normal(shape), 11); n3 = (n3 - n3.mean()) / n3.std()
    crust = np.array([(70, 56, 52), (120, 92, 80), (176, 72, 30), (120, 40, 22)], float)   # hotter (owner, 2026-12-09): darker, redder crust   # dark grey, grey, rust, dark rust
    t = np.clip(n1 * 3, 0, 2.999); i = t.astype(int); f = (t - i)[..., None]
    base = crust[i] * (1 - f) + crust[np.minimum(i + 1, 3)] * f
    base = np.clip(base * rocky(shape, cx, cy, r, (255, 255, 255), seed + 20) / 255, 0, 255)   # rough, matte crust
    vein = np.clip(1 - np.abs(n2 + 0.3 * n3) / (0.4 if cool else 0.75), 0, 1) ** 1.1      # thin lines along the noise's zero
    hot = np.array((255, 226, 110), float) * vein[..., None] ** 2 + np.array((246, 110, 24), float) * (1 - vein[..., None] ** 2)
    pool = np.clip((n1 - (0.62 if cool else 0.5)) * 4, 0, 1)                       # pools of molten rock
    vein = np.maximum(vein, pool)
    a = (np.clip(vein * 1.7, 0, 1) * (0.75 if cool else 1.0))[..., None]
    return base * (1 - a) + hot * a
w = paint(m.shape, [(disc(m.shape, ex, ey, er), molten(m.shape, ex, ey, er, False, 7), 0.95), (land, molten(m.shape, ex, ey, er, True, 8), 0.95),
                    (disc(m.shape, mx, my, mr), rocky(m.shape, mx, my, mr, MOON, 13, 26), 0.92)])
print('earth', svg('earth-after.svg', m, w))
# 3. RNA (orange) and DNA (blue), as before
m = load('rnadna'); lab, k = ndi.label(ndi.binary_dilation(m, iterations=3))
sl = ndi.find_objects(lab)
mol = np.zeros_like(m)
for i, (sy, sx) in enumerate(sl):
    if sy.stop - sy.start > 150:
        mol |= lab == i + 1
mol = ndi.binary_dilation(mol & m, iterations=10)
xx = np.arange(m.shape[1])[None, :]
w = paint(m.shape, [(mol & (xx < 560), (224, 138, 60), 0.75), (mol & (xx >= 560), (79, 134, 198), 0.75)])
print('rnadna', svg('rna-dna.svg', m, w))
# 4. the cell: its wall, the water inside, the RNA
m = load('cell2'); lab = regions(m)
H, W = m.shape; yy, xx = np.mgrid[0:H, 0:W]; R = np.hypot(xx - 660, yy - 633)
inner = (R < 482)                 # all the water inside the wall, the RNA's middle loop too (owner, 2026-12-09)
wall = (R > 474) & (R < 626)
l2, n2 = ndi.label(m & (R < 470)); s2 = ndi.sum(m, l2, range(1, n2 + 1))
strand = ndi.binary_dilation(l2 == 1 + int(np.argmax(s2)), iterations=8)
tails = (R > 514) & (R < 586)       # the wall's oily middle, darker; the heads on either side yellow
w = paint(m.shape, [(inner, (196, 222, 170), 0.8), (wall, (240, 206, 98), 0.8), (tails, (196, 146, 92), 0.8), (strand, (224, 138, 60), 0.85)])
info = svg('cell.svg', m, w)
print('cell', info)
import json; json.dump(info, open('cell_box.json', 'w'))
