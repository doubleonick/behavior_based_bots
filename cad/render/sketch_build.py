"""Turn an OpenSCAD render into the notebook's ink-and-wash: ink lines where parts
meet and where the shading turns (holes, edges), a pale wash of each part's colour,
the background left as paper (transparent)."""
import sys, numpy as np
from PIL import Image, ImageFilter
from skimage import feature, segmentation, morphology, color, filters

INK = np.array([43, 33, 24])
def sketch(src, ids_src, dst, wash_strength=0.8):
    im = np.asarray(Image.open(src).convert('RGB')).astype(float) / 255
    idim = np.asarray(Image.open(ids_src).convert('RGB')).astype(float) / 255
    bg = np.all(np.abs(im - im[2, 2]) < 0.02, axis=2)
    fg = ~morphology.opening(bg, morphology.disk(1))
    # parts: quantise colour, label regions; their borders are the main ink lines
    lab = color.rgb2lab(idim)
    q = (np.round(lab[..., 1] / 12).astype(int) * 10000 + np.round(lab[..., 2] / 12).astype(int) * 100
         + np.round(lab[..., 0] / 22).astype(int))
    q[~fg] = -1
    border = segmentation.find_boundaries(q, mode='inner')
    # inner lines: edges in the shading (holes, folds), finer
    gray = color.rgb2gray(im)
    inner = feature.canny(color.rgb2gray(idim), sigma=1.8, low_threshold=0.05, high_threshold=0.12) & fg
    outline = segmentation.find_boundaries(fg, mode='inner')
    lines = morphology.remove_small_objects(border | inner, 12)
    w = np.zeros(gray.shape)
    w[lines] = 0.75
    w[morphology.dilation(outline, morphology.disk(1))] = 1.0
    w = filters.gaussian(w, 0.8)
    alpha_line = np.clip(w * 1.6, 0, 1)
    # the wash: each part's colour, paler and softer, a little uneven like paint
    soft = np.asarray(Image.fromarray((im * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))).astype(float) / 255
    hsv = color.rgb2hsv(soft)
    hsv[..., 1] *= 0.75
    hsv[..., 2] = 0.3 + 0.7 * hsv[..., 2]
    washc = color.hsv2rgb(hsv)
    paper = np.array([0.95, 0.92, 0.84])
    washc = paper * (1 - wash_strength) + washc * wash_strength * 1.0 + 0 * paper
    rng = np.random.default_rng(3)
    grain = filters.gaussian(rng.random(gray.shape), 3) - 0.5
    washc = np.clip(washc + grain[..., None] * 0.08, 0, 1)
    a_wash = filters.gaussian(fg.astype(float), 1.0) * 0.92
    rgb = washc * (1 - alpha_line[..., None]) + INK / 255 * alpha_line[..., None]
    a = np.clip(np.maximum(a_wash, alpha_line), 0, 1)
    out = np.dstack([rgb, a])
    # crop to the drawing
    ys, xs = np.where(a > 0.05)
    out = out[max(0, ys.min() - 8):ys.max() + 8, max(0, xs.min() - 8):xs.max() + 8]
    Image.fromarray((out * 255).astype(np.uint8), 'RGBA').save(dst)

if __name__ == '__main__':
    sketch(sys.argv[1], sys.argv[2], sys.argv[3])
