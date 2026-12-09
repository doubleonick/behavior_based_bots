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
rock = np.where(in_small[..., None], sphere(m.shape, *SMALL, GREY), sphere(m.shape, *BIG, GREY))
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
w = paint(m.shape, [(disc(m.shape, ex, ey, er), sphere(m.shape, ex, ey, er, MAGMA), 0.9), (land, sphere(m.shape, ex, ey, er, LAND), 0.95),
                    (disc(m.shape, mx, my, mr), sphere(m.shape, mx, my, mr, MOON), 0.9)])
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
inner = (R < 505)                 # all the water inside the wall, the RNA's middle loop too (owner, 2026-12-09)
wall = (R > 498) & (R < 602)
l2, n2 = ndi.label(m & (R < 470)); s2 = ndi.sum(m, l2, range(1, n2 + 1))
strand = ndi.binary_dilation(l2 == 1 + int(np.argmax(s2)), iterations=8)
w = paint(m.shape, [(inner, (196, 222, 170), 0.8), (wall, (230, 190, 110), 0.75), (strand, (224, 138, 60), 0.85)])
info = svg('cell.svg', m, w)
print('cell', info)
import json; json.dump(info, open('cell_box.json', 'w'))
