"""Builds web/mockups/guide/v1_build.html: Vehicle 1's build steps as notebook spreads,
with the drawings sketched over the CAD (cad/render/val_v1_build.scad + sketch_build.py)."""
from PIL import Image
import base64, io, json, sys
D = sys.argv[1]          # folder with the drawings w_<name>.png
import os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'waypoint1.html')
art = {}
for n in ['parts', 'frame', 'motion', 'battery', 'matrix', 'servo', 'm12', 'front', 'done']:
    b = io.BytesIO(); Image.open(f'{D}/w_{n}.png').save(b, 'WEBP', quality=82, method=6)
    art[n] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
# the setup screens: stills from the owner's timelapse (web/reference/setup_v1/)
SHOTS = os.path.join(HERE, '..', '..', 'reference', 'setup_v1')
for n in ['01_face_greeting', '02_mount_servo_left', '03_wire_plus', '04_dark_point_moon',
          '05_bright_point_sun', '06_check']:
    im = Image.open(os.path.join(SHOTS, n + '.jpg')).convert('RGB')
    im = im.crop((int(im.width * .12), int(im.height * .08), int(im.width * .88), int(im.height * .84))).resize((300, 300))
    b = io.BytesIO(); im.save(b, 'WEBP', quality=80, method=6)
    art['s' + n[:2]] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
src = open(SRC).read()
style = src[src.index('<style>'):src.index('</style>') + 8]
style = style.replace("/* Layout: waypoint 1 as a notebook", "/* Layout: Vehicle 1's build as notebook spreads (waypoint1.html's frame)")
extra = """<style>
/* the build steps: a number, a few words, a drawing */
.step{display:grid;grid-template-columns:34px 1fr;gap:4px 10px;align-items:start;margin:0 0 8px}
.step .n{font:700 22px/1 var(--hand);color:var(--ink);border:2px solid var(--ink);border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center}
.step img{grid-column:1/-1;display:block;width:100%;max-width:380px;margin:0 auto}
.step p{margin:2px 0 0}
/* two steps on one page: smaller drawings */
.step.pair img{max-width:290px}
.lbl{position:absolute;font:400 16px/1.1 var(--hand);color:var(--ink);text-align:center;transform:translateX(-50%);white-space:nowrap}
.partsfig{position:relative;max-width:440px;margin:4px auto 30px}
.partsfig img{display:block;width:100%}
.screens{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}
/* a setup card: the photo of Val's screen, taped in, and what to do */
.card{display:grid;grid-template-columns:96px 1fr;gap:4px 12px;align-items:center;margin:0 0 9px}
.card img{width:96px;height:96px;object-fit:cover;border-radius:4px;transform:rotate(-1.2deg);box-shadow:0 1px 3px rgba(0,0,0,.35);border:3px solid #fbf8f0}
.card:nth-child(even) img{transform:rotate(1deg)}
.card p{margin:0;font-size:18px;line-height:1.35}
.press{font:700 15px var(--read);color:var(--pen);white-space:nowrap}
.parts{columns:2;margin:4px 0 0;padding-left:20px}
.parts li{font-size:17px;line-height:1.3}
.screen{width:58px;height:58px;border-radius:8px;background:#c9ced6;border:2px solid var(--ink);padding:5px;display:block}
.screen b{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;width:100%;height:100%;background:#0c0c0c;border-radius:4px;padding:3px}
.screen i{border-radius:1px;background:#262626}
.screen i.on{background:#7be07b}
</style>"""
def screen(lit):
    return '<span class="screen"><b>' + ''.join(f'<i class="{"on" if (r, c) in lit else ""}"></i>' for r in range(5) for c in range(5)) + '</b></span>'
face = {(1, 1), (1, 3), (3, 1), (3, 2), (3, 3)}
page = open(os.path.join(HERE, 'v1_build.tpl.html')).read()
page = page.replace('{{STYLE}}', style + '\n' + extra).replace('{{FACE}}', screen(face)).replace('{{ART}}', json.dumps(art))
open(sys.argv[2], 'w').write(page)
print('ok', len(page))
