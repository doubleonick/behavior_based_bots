# finish the cell (owner, 2026-12-09): the lipid bilayer all the way round, ticks (bases)
# along the whole RNA strand, and the "Membrane enclosed RNA" arrow pointing at the strand
import numpy as np, math, random
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from skimage import measure
random.seed(4)
m = np.asarray(Image.open('m_cell.png')) < 128
H, W = m.shape
cx, cy = 660, 633
yy, xx = np.mgrid[0:H, 0:W]
R = np.hypot(xx - cx, yy - cy)
# 1. the old arrow: its pixels outside the main ring, in its strip
box = (xx >= 1196) & (xx <= 1228) & (yy >= 670) & (yy <= 935) & (R > 546)
m = m & ~box
# 1b. the handwriting (2026-12-09, owner: it looks bad): the speech bubble and its words,
# and the two labels, go; the guide letters them over the picture, and the bubble is drawn
# again below. By area, outside the wall (the letters touch the bubble's line)
outside = R > 612
zone = ((xx > 1232) & (yy < 1030) & outside) | ((xx > 1080) & (yy < 330) & outside)    # the bubble and its words
zone |= (xx > 1255) & (yy > 400) & (yy < 1000) & (R > 600)                  # the old bubble's line, close by the wall
zone |= (xx > 1120) & (yy > 880) & outside                                   # "Membrane enclosed RNA"
zone |= (yy > 1150) & (xx < 760) & outside                                   # "Lipid Membrane"
zone |= (yy > 1100) & (xx >= 300) & (xx < 760) & outside
m = m & ~zone
# 1d. the owner's wall goes too (owner, 2026-12-09: "get rid of my attempt at the membrane and
# draw your interpretation"), with the old "Lipid Membrane" arrow; only the RNA inside is kept
m = m & (R < 480)
img = Image.fromarray(np.where(m, 0, 255).astype(np.uint8))
g = ImageDraw.Draw(img)
INKW = 6
# 1c. the speech bubble, drawn again: a rounded box, its tail pointing at the cell's wall
BUB = (1300, 40, 1728, 800)          # left, top, right, bottom (the words go inside)
def wobline(pts, w=6):
    out = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        L_ = math.hypot(x1 - x0, y1 - y0); n = max(2, int(L_ / 10))
        if L_ < 1:
            continue
        for k in range(n):
            t = k / n; o = 1.6 * math.sin((x0 + y0 + t * L_) / 37.0)
            out.append((x0 + (x1 - x0) * t - (y1 - y0) / L_ * o, y0 + (y1 - y0) * t + (x1 - x0) / L_ * o))
    out.append(pts[-1]); g.line(out, fill=0, width=w, joint='curve')
l, t_, r_, b_ = BUB; rad = 60
def arc(cx_, cy_, a0, a1):
    return [(cx_ + rad * math.cos(math.radians(a)), cy_ + rad * math.sin(math.radians(a))) for a in np.linspace(a0, a1, 10)]
tail_y0, tail_y1, tip = 170, 290, (1222, 236)
path = [(l, tail_y1)] + [(l, b_ - rad)] + arc(l + rad, b_ - rad, 180, 90) + [(r_ - rad, b_)] + arc(r_ - rad, b_ - rad, 90, 0) \
    + [(r_, t_ + rad)] + arc(r_ - rad, t_ + rad, 0, -90) + [(l + rad, t_)] + arc(l + rad, t_ + rad, -90, -180) + [(l, tail_y0), tip, (l, tail_y1)]
wobline(path)
# 2. the wall, drawn new: a lipid bilayer. Two rows of heads (little round loops), the outer row
# facing the ocean, the inner row facing the water inside; each lipid's two tails reach into the
# middle of the wall, where the two rows' tails meet (oily, so no water gets through)
R_OUT, R_IN, R_MID = 604, 496, 550       # bigger, fewer heads (owner, 2026-12-09: like the reference)
def lipid(a, rc, inward):
    hx, hy = cx + rc * math.cos(a), cy + rc * math.sin(a)
    hr = 19 + random.uniform(-1, 1)
    pts = [(hx + hr * math.cos(t), hy + hr * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 26)]
    g.line(pts, fill=0, width=6, joint='curve')
    sgn = -1 if inward else 1                           # outer heads' tails go in; inner heads' go out
    r0 = rc + sgn * (hr - 1)
    r1 = R_MID - sgn * 3
    for off in (-7, 7):
        ox, oy = off * -math.sin(a), off * math.cos(a)
        seg = []
        for k in range(7):
            t = k / 6; r = r0 + (r1 - r0) * t
            wig = 1.8 * math.sin(t * math.pi * 2 + off)      # a little kink, like a fatty tail
            seg.append((cx + r * math.cos(a) + ox + wig * -math.sin(a), cy + r * math.sin(a) + oy + wig * math.cos(a)))
        g.line(seg, fill=0, width=4, joint='curve')
added = 0
for rc, inward in ((R_OUT, True), (R_IN, False)):
    n = int(2 * math.pi * rc / 44)
    for k in range(n):
        lipid(2 * math.pi * k / n + random.uniform(-0.004, 0.004), rc + random.uniform(-1.5, 1.5), inward)
        added += 1
print('lipids drawn', added)
m2 = np.asarray(img) < 128
# 3. the RNA: the big outline inside the cell; ticks all along its edge, where none are
lab, n = ndi.label(m & (R < 470))
sizes = ndi.sum(m, lab, range(1, n + 1))
strand = lab == 1 + int(np.argmax(sizes))
solid = ndi.binary_fill_holes(ndi.binary_closing(strand, iterations=3))
c = max(measure.find_contours(solid.astype(float), 0.5), key=len)
dist = np.r_[0, np.cumsum(np.hypot(np.diff(c[:, 0]), np.diff(c[:, 1])))]
others = m & ~ndi.binary_dilation(strand, iterations=4)     # ink near the strand that is not the strand: old ticks
ticks = 0
for s in np.arange(0, dist[-1], 30):
    i = int(np.searchsorted(dist, s)); j = min(i + 3, len(c) - 1); k = max(i - 3, 0)
    py, px = c[i]; ty, tx = c[j] - c[k]; L = math.hypot(tx, ty) or 1
    nx, ny = ty / L, -tx / L
    # outward: away from the solid ribbon
    if solid[int(np.clip(py + ny * 6, 0, H - 1)), int(np.clip(px + nx * 6, 0, W - 1))]:
        nx, ny = -nx, -ny
    near = others[max(0, int(py) - 16):int(py) + 17, max(0, int(px) - 16):int(px) + 17].any()
    if near:
        continue
    ln = 16 + random.uniform(-3, 4)
    g.line([(px + nx * 2, py + ny * 2), (px + nx * ln, py + ny * ln)], fill=0, width=4)
    ticks += 1
print('ticks added', ticks)
# 4. the arrow (2026-12-09): straight in through the wall, square to it, to the long curvy
# RNA line in the middle (not along between the wall's two layers)
ang = math.radians(36)
ux, uy = math.cos(ang), math.sin(ang)
pts = np.argwhere(strand)
# the strand's pixel nearest the line in from the wall at this angle
dperp = np.abs((pts[:, 1] - cx) * uy - (pts[:, 0] - cy) * ux)
along = (pts[:, 1] - cx) * ux + (pts[:, 0] - cy) * uy
cand = np.where(along > 0, dperp, 1e9)
ty_, tx_ = pts[np.argmin(cand - 0.02 * along)]
start = (cx + 668 * ux, cy + 668 * uy)
tip = (tx_ + 14 * ux, ty_ + 14 * uy)
g.line([start, tip], fill=0, width=5)
dx, dy = -ux, -uy
for sgn in (-1, 1):
    g.line([tip, (tip[0] - 24 * dx + sgn * 11 * -dy, tip[1] - 24 * dy + sgn * 11 * dx)], fill=0, width=5)
print('arrow from', [round(v) for v in start], 'to', [round(v) for v in tip])
# 5. a second arrow: "Lipid Membrane", into the middle of the wall (owner, 2026-12-09); the first
# arrow is labelled "RNA"
ang = math.radians(20)
ux, uy = math.cos(ang), math.sin(ang)
start = (cx + 700 * ux, cy + 700 * uy)
tip = (cx + 556 * ux, cy + 556 * uy)
g.line([start, tip], fill=0, width=5)
dx, dy = -ux, -uy
for sgn in (-1, 1):
    g.line([tip, (tip[0] - 24 * dx + sgn * 11 * -dy, tip[1] - 24 * dy + sgn * 11 * dx)], fill=0, width=5)
print('arrow 2 from', [round(v) for v in start], 'to', [round(v) for v in tip])
img.save('m_cell2.png')
img.resize((W // 3, H // 3)).save('v_cell2.png')
