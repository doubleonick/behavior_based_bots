"""Builds web/mockups/guide/v1_build.html: Vehicle 1's build as LEGO-style instructions in
notebook spreads (owner, 2026-12-01): each step a number, a callout of the parts it uses
(drawn to the same scale) and the drawing; sub-assemblies in their own boxes; almost no
words. Drawings: cad/render/render_build_v1.sh (the CAD, sketched over in ink and wash).
Setup cards: stills of Val's real screens (web/reference/setup_v1/).
    python make_v1_build.py <folder with the drawings> <out.html>"""
from PIL import Image
import base64, io, json, os, sys
D = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'waypoint1.html')

def b64(im, q=82):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

art = {}
for f in sorted(os.listdir(D)):
    if f.startswith('w_') and f.endswith('.png'):
        im = Image.open(os.path.join(D, f))
        if f.startswith('w_p_'):          # the callout parts: all halved, so they keep one scale
            im = im.resize((max(1, im.width // 2), max(1, im.height // 2)), Image.LANCZOS)
        art[f[2:-4]] = b64(im)
SHOTS = os.path.join(HERE, '..', '..', 'reference', 'setup_v1')
for n in ['01_face_greeting', '02_mount_servo_left', '03_wire_plus', '04_dark_point_moon',
          '05_bright_point_sun', '06_check']:
    im = Image.open(os.path.join(SHOTS, n + '.jpg')).convert('RGB')
    im = im.crop((int(im.width * .12), int(im.height * .08), int(im.width * .88), int(im.height * .84))).resize((300, 300))
    art['ph' + n[:2]] = b64(im, 80)

src = open(SRC).read()
style = src[src.index('<style>'):src.index('</style>') + 8]
style = style.replace("/* Layout: waypoint 1 as a notebook", "/* Layout: Vehicle 1's build as notebook spreads (waypoint1.html's frame)")
extra = """<style>
/* LEGO-style steps: a big number, a callout of the parts (same scale), the drawing */
.lg{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:start;margin:0 0 10px}
.lg .num{font:700 40px/1 var(--hand);color:var(--ink);min-width:30px}
.call{display:inline-flex;flex-wrap:wrap;align-items:flex-end;gap:4px 12px;background:rgba(255,253,246,.75);border:1.5px solid var(--rule);border-radius:6px;padding:6px 10px;justify-self:start}
.call span{display:inline-flex;align-items:flex-end;gap:2px;font:700 18px/1 var(--hand);color:var(--ink)}
.call img{display:block;height:auto}
.lg .big{grid-column:1/-1;display:block;max-width:100%;margin:0 auto}
.chip{display:inline-block;font:700 15px var(--read);color:#fff;background:var(--pen);border-radius:4px;padding:1px 7px;margin-left:4px;vertical-align:middle}
.turnover{display:flex;align-items:center;gap:6px;margin:0 0 4px}
/* a sub-assembly: its own box, its own small numbers */
.sub{border:2px solid var(--ink);border-radius:8px;background:rgba(255,253,246,.45);padding:8px 10px;margin:0 0 10px}
.sub .lg .num{font-size:26px}
.sub .arrow{font:700 28px var(--hand);color:var(--ink);text-align:center;margin:-4px 0}
/* setup cards: the photo of Val's screen taped in, and the press */
.cards{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px}
.card{display:flex;flex-direction:column;align-items:center;gap:4px}
.card img{width:118px;height:118px;object-fit:cover;border-radius:4px;transform:rotate(-1.2deg);box-shadow:0 1px 3px rgba(0,0,0,.35);border:3px solid #fbf8f0}
.card:nth-child(even) img{transform:rotate(1deg)}
.press{display:inline-flex;align-items:center;gap:6px;height:22px}
.dot{width:14px;height:14px;border-radius:50%;background:var(--pen)}
.bar{width:44px;height:14px;border-radius:7px;background:var(--pen)}
.press svg{height:22px;width:auto}
.legend{display:flex;gap:18px;align-items:center;justify-content:center;margin:2px 0 10px}
</style>"""
page = open(os.path.join(HERE, 'v1_build.tpl.html')).read()
page = page.replace('{{STYLE}}', style + '\n' + extra).replace('{{ART}}', json.dumps(art))
open(sys.argv[2], 'w').write(page)
print('ok', len(page))
