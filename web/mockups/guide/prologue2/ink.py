# a photo crop -> clean ink mask (dark pen lines); paper and ruled lines removed
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
def ink(src, box, out=None, thr=0.20, minsize=30, scale=2):
    im = Image.open(src).crop(box).convert('RGB')
    im = im.resize((im.width * scale, im.height * scale), Image.LANCZOS)
    a = np.asarray(im).astype(float) / 255
    g = a.mean(axis=2)
    bg = ndi.gaussian_filter(ndi.grey_closing(g, size=(25, 25)), 6)   # the paper: the pen lines closed over
    d = np.clip((bg - g) / np.maximum(bg, 0.2), 0, 1)
    d = ndi.gaussian_filter(d, 0.8)
    blue = a[:, :, 2] - a[:, :, 0]
    m = (d > thr) & ~((blue > 0.02) & (d < 0.40))
    # ruled lines: thin, horizontal runs. Remove pixels in long horizontal runs only 1-3 px tall
    open_h = ndi.binary_opening(m, structure=np.ones((1, 25)))
    thin = open_h & ~ndi.binary_opening(m, structure=np.ones((6, 1)))
    m = m & ~ndi.binary_dilation(thin & ~ndi.binary_dilation(ndi.binary_opening(m, np.ones((5,5))), iterations=2), iterations=1)
    lab, n = ndi.label(m)
    sizes = ndi.sum(m, lab, range(1, n + 1))
    sl = ndi.find_objects(lab)
    ok = np.zeros(n + 1, bool)
    for i, (sy, sx) in enumerate(sl):
        h, w = sy.stop - sy.start, sx.stop - sx.start
        flat = h <= 9 and w > 2.5 * h and sizes[i] < 600      # a scrap of a ruled line
        edge = sy.start == 0 or sx.start == 0 or sy.stop == m.shape[0] or sx.stop == m.shape[1]
        ok[i + 1] = sizes[i] >= minsize and not flat and not (edge and sizes[i] < 1500)
    keep = ok[lab]
    if out:
        Image.fromarray(np.where(keep, 0, 255).astype(np.uint8)).save(out)
    return keep
