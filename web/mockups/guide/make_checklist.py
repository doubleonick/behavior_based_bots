"""Builds web/mockups/guide/checklist.html: Val's agent checklist, the expedition's spine
(owner, 2026-12-02; rungs tentative). One spread in the notebook frame (waypoint1.html's
style): four strands, each rung with the badge of the creature that showed it and a
pencilled box for "Val can do it too". A row of tabs under the notebook shows it at
different points of the expedition."""
import base64, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ST = os.path.join(HERE, '..', '..', 'guide', 'art', 'notebook', 'stickers')
src = open(os.path.join(HERE, 'waypoint1.html')).read()
style = src[src.index('<style>'):src.index('</style>') + 8]
style = style.replace("/* Layout: waypoint 1 as a notebook", "/* Layout: Val's agent checklist, one spread (waypoint1.html's frame)")
art = {}
for f in os.listdir(ST):
    if f.endswith('.svg'):
        art[f[:-4]] = 'data:image/svg+xml;base64,' + base64.b64encode(open(os.path.join(ST, f), 'rb').read()).decode()
art['valtop'] = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(HERE, '..', '..', 'guide', 'art', 'notebook', 'build', 'v1', 'top.webp'), 'rb').read()).decode()
# strands and rungs: text, the badge (a sticker, or None), where it is earned (a stage)
STAGES = ['Meet Val', 'Waypoint 1', 'Waypoint 2', 'Waypoint 3', 'the end']
RUNGS = [
  ('Navigate', [
    ('moves more or less with what it senses', 'jelly', 1, 'waypoint 1 · jellies'),
    ('turns toward or away', 'flatworm', 2, 'waypoint 2 · flatworm'),
    ('arrives and stays, or visits and leaves', 'hummingbird', 3, 'waypoint 3 · hummingbird'),
    ('balances many pulls at once', 'ant', 4, 'desert ants'),
    ('puts one goal ahead of another', None, 4, 'jawless fish'),
  ]),
  ('Manipulate', [
    ('pushes things out of its way', None, 4, 'a side trail'),
    ('grabs and carries', 'ant', 4, 'ants (with a claw)'),
    ('changes its world for later: leaves a trail', None, 4, 'Val lays a trail'),
  ]),
  ('Communicate', [
    ("shows what's going on inside", 'val-badge', 0, 'Meet Val · its face'),
    ("follows another's signal", 'moth', 4, 'a trail, a song'),
    ("sends a signal that changes another's behaviour", 'frog', 4, 'two Vals'),
  ]),
  ('Inside', [
    ('gets used to things', 'seahare', 4, 'sea hare'),
    ('remembers', None, 4, 'roundworm, again'),
    ('learns', 'bee', 4, 'bee'),
  ]),
]
LAST = ('needs something of its own', 'uncharted')
data = {'stages': STAGES, 'rungs': RUNGS, 'last': LAST, 'art': art}
page = open(os.path.join(HERE, 'checklist.tpl.html')).read()
page = page.replace('{{STYLE}}', style).replace('{{DATA}}', json.dumps(data))
open(os.path.join(HERE, 'checklist.html'), 'w').write(page)
print('ok', len(page))
