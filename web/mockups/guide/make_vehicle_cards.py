"""Builds web/mockups/guide/vehicle_cards.html: the two-sided vehicle cards (2026-12-02),
in the notebook frame (waypoint1.html's style)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'waypoint1.html')).read()
style = src[src.index('<style>'):src.index('</style>') + 8].replace("/* Layout: waypoint 1 as a notebook", "/* Layout: the vehicle cards, one spread (waypoint1.html's frame)")
page = open(os.path.join(HERE, 'vehicle_cards.tpl.html')).read().replace('{{STYLE}}', style)
open(os.path.join(HERE, 'vehicle_cards.html'), 'w').write(page)
print('ok', len(page))

# the print sheet: each card's front and back side by side, to cut, fold and glue
tpl = open(os.path.join(HERE, 'vehicle_cards.tpl.html')).read()
face_css = tpl[tpl.index('.face{'):tpl.index('.cardhint')]
card_js = tpl[tpl.index('// a lamp at'):tpl.index('function card(c, i)')]
sheet = open(os.path.join(HERE, 'vehicle_cards_print.tpl.html')).read().replace('{{FACECSS}}', face_css).replace('{{CARDJS}}', card_js)
open(os.path.join(HERE, 'vehicle_cards_print.html'), 'w').write(sheet)
print('ok print', len(sheet))
