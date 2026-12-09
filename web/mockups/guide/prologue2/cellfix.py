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
img = Image.fromarray(np.where(m, 0, 255).astype(np.uint8))
g = ImageDraw.Draw(img)
INKW = 6
# 2. where is the outer row already drawn? (ink between R 556 and 600, by angle)
def outer_drawn(a):
    rs = np.arange(556, 600, 2)
    xs = (cx + rs * math.cos(a)).astype(int); ys = (cy + rs * math.sin(a)).astype(int)
    ok = (xs >= 0) & (xs < W) & (ys >= 0) & (ys < H)
    return m[ys[ok], xs[ok]].sum()
step = math.radians(5.3)
a = -math.pi
added = 0
while a < math.pi:
    # look a little either side: a drawn stretch counts
    drawn = sum(outer_drawn(a + k * math.radians(1.5)) for k in (-1, 0, 1)) > 4
    deg = math.degrees(a)
    # not where the speech bubble's tail is (to the right, just above the middle)
    if not drawn and not (-40 < deg < -8):
        rc = 568 + random.uniform(-3, 3)
        hx, hy = cx + rc * math.cos(a), cy + rc * math.sin(a)
        # a head: a little loop, longer across the wall than along it
        rt, rr = 15 + random.uniform(-1.5, 1.5), 19 + random.uniform(-2, 2)
        pts = []
        for k in range(28):
            t = 2 * math.pi * k / 28
            u, v = rt * math.cos(t), rr * math.sin(t)   # u along the wall, v across it
            pts.append((hx + u * -math.sin(a) + v * math.cos(a), hy + u * math.cos(a) + v * math.sin(a)))
        g.line(pts + [pts[0]], fill=0, width=INKW, joint='curve')
        # its two tails, reaching in to the inner row
        for off in (-6, 6):
            ox, oy = off * -math.sin(a), off * math.cos(a)
            r0, r1 = rc - rr + 2, 541
            g.line([(cx + r0 * math.cos(a) + ox, cy + r0 * math.sin(a) + oy), (cx + r1 * math.cos(a) + ox * 0.6, cy + r1 * math.sin(a) + oy * 0.6)], fill=0, width=4)
        added += 1
    a += step + math.radians(random.uniform(-0.3, 0.3))
print('heads added', added)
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
# 4. the arrow, from the label up to the strand's right-hand end
pts = np.argwhere(strand)
end = pts[np.argmax(pts[:, 1] - 0.3 * abs(pts[:, 0] - 640))]
ey, ex = end
tip = (ex + 14, ey + 10)
start = (1210, 928)
ctrl = (1150, 760)
curve = [((1 - t) ** 2 * start[0] + 2 * (1 - t) * t * ctrl[0] + t * t * tip[0], (1 - t) ** 2 * start[1] + 2 * (1 - t) * t * ctrl[1] + t * t * tip[1]) for t in np.linspace(0, 1, 40)]
g.line(curve, fill=0, width=5, joint='curve')
dx, dy = curve[-1][0] - curve[-4][0], curve[-1][1] - curve[-4][1]; L = math.hypot(dx, dy); dx, dy = dx / L, dy / L
for sgn in (-1, 1):
    g.line([tip, (tip[0] - 22 * dx + sgn * 11 * -dy, tip[1] - 22 * dy + sgn * 11 * dx)], fill=0, width=5)
print('arrow to', ex, ey)
img.save('m_cell2.png')
img.resize((W // 3, H // 3)).save('v_cell2.png')
