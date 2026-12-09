# ink mask + wash (RGBA) -> the guide's ink-and-wash SVG: the wash as an image under a
# watery filter, the ink traced to vector by potrace (as the first prologue pictures)
import numpy as np, subprocess, base64, io, re
from PIL import Image
def svg(name, ink, wash, scale=0.5, pad=12):
    ys, xs = np.nonzero(ink)
    y0, y1, x0, x1 = max(0, ys.min() - pad), min(ink.shape[0], ys.max() + pad), max(0, xs.min() - pad), min(ink.shape[1], xs.max() + pad)
    ink = ink[y0:y1, x0:x1]; wash = wash[y0:y1, x0:x1]
    H, W = ink.shape
    Image.fromarray(np.where(ink, 0, 255).astype(np.uint8)).convert('1').save('t.pbm')
    subprocess.run(['potrace', '-s', '-t', '6', '-a', '1.1', '-O', '0.4', '--flat', '-o', 't.svg', 't.pbm'], check=True)
    t = open('t.svg').read()
    paths = re.findall(r'<path d="([^"]+)"', t)
    tr = re.search(r'<g transform="([^"]+)"', t).group(1)
    w = Image.fromarray(wash.astype(np.uint8), 'RGBA').resize((W // 2, H // 2), Image.LANCZOS)
    buf = io.BytesIO(); w.save(buf, 'PNG', optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode()
    id_ = 'w' + re.sub('[^a-z]', '', name)[:5]
    vw, vh = round(W * scale), round(H * scale)
    out = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{vw}" height="{vh}"><defs><filter id="{id_}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="18"/><feGaussianBlur stdDeviation="2.5"/></filter></defs><image href="data:image/png;base64,{b64}" x="0" y="0" width="{W}" height="{H}" opacity="0.62" filter="url(#{id_})"/><g transform="{tr}" fill="#2b2118" stroke="none">{''.join(f'<path d="{p}"/>' for p in paths)}</g></svg>'''
    open(name, 'w').write(out)
    return {'bytes': len(out), 'x0': int(x0), 'y0': int(y0), 'W': int(W), 'H': int(H)}
def paint(shape, regions):
    # regions: [(bool mask, (r,g,b), alpha 0..1)], later ones on top
    out = np.zeros(shape + (4,), float)
    for msk, col, al in regions:
        for k in range(3):
            c = col[..., k] if isinstance(col, np.ndarray) else col[k]   # a colour, or a shaded picture of one
            out[..., k] = np.where(msk, c, out[..., k])
        out[..., 3] = np.where(msk, al * 255, out[..., 3])
    return out

def sphere(shape, cx, cy, r, col, light=(-0.55, -0.6, 0.58)):
    """col, shaded as a ball lit from the upper left: bright on that side, dark on the far one."""
    yy, xx = np.mgrid[0:shape[0], 0:shape[1]]
    nx, ny = (xx - cx) / r, (yy - cy) / r
    nz = np.sqrt(np.clip(1 - nx ** 2 - ny ** 2, 0, 1))
    L = np.array(light) / np.linalg.norm(light)
    lam = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
    f = 0.42 + 0.78 * lam                                  # in shadow, about half as bright
    f = f + 0.25 * np.clip(lam - 0.85, 0, 1) / 0.15        # a soft highlight
    return np.clip(np.array(col)[None, None, :] * f[..., None], 0, 255)
