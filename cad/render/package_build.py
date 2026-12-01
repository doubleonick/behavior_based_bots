"""Packages a build's drawings and setup photos for the guide (2026-12-01).

    python cad/render/package_build.py v1

Copies cad/render/build_<name>/w_*.png into web/guide/art/notebook/build/<name>/ as WebP
(parts for the callouts at half size, so they keep one scale), and the setup-screen
stills from web/reference/setup_<name>/ into web/guide/art/notebook/setup/<name>/,
cropped to the screen. Run it after render_build_<name>.sh."""
import os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
name = sys.argv[1] if len(sys.argv) > 1 else 'v1'
src = os.path.join(ROOT, 'cad', 'render', 'build_' + name)
dst = os.path.join(ROOT, 'web', 'guide', 'art', 'notebook', 'build', name)
os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    if not (f.startswith('w_') and f.endswith('.png')):
        continue
    im = Image.open(os.path.join(src, f))
    if f.startswith('w_p_'):
        im = im.resize((max(1, im.width // 2), max(1, im.height // 2)), Image.LANCZOS)
    im.save(os.path.join(dst, f[2:-4] + '.webp'), 'WEBP', quality=82, method=6)
shots = os.path.join(ROOT, 'web', 'reference', 'setup_' + name)
if os.path.isdir(shots):
    sdst = os.path.join(ROOT, 'web', 'guide', 'art', 'notebook', 'setup', name)
    os.makedirs(sdst, exist_ok=True)
    for f in sorted(os.listdir(shots)):
        if f.endswith('.jpg'):
            im = Image.open(os.path.join(shots, f)).convert('RGB')
            im = im.crop((int(im.width * .12), int(im.height * .08), int(im.width * .88), int(im.height * .84))).resize((300, 300))
            im.save(os.path.join(sdst, f[:-4] + '.webp'), 'WEBP', quality=80, method=6)
print('packaged', name)
