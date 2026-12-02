"""Builds web/mockups/guide/waypoint1_flow.html: waypoint 1's revised flow (2026-12-02):
Watch in the creatures' habitats, then rank the vehicle cards. Uses waypoint1.html's style,
the cards from vehicle_cards.html (run make_vehicle_cards.py first) and the guide's woodlouse."""
import os, base64
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'waypoint1.html')).read()
style = src[src.index('<style>'):src.index('</style>') + 8]
cards = open(os.path.join(HERE, 'vehicle_cards.html')).read()
card_js = cards[cards.index('// the source: anything'):cards.index('function card(c, i)')]
louse = open(os.path.join(HERE, '..', '..', 'guide', 'art', 'notebook', 'creatures', 'woodlouse.svg'), 'rb').read()
page = open(os.path.join(HERE, 'waypoint1_flow.tpl.html')).read().replace('{{STYLE}}', style).replace('{{CARDJS}}', card_js)
page = page.replace('{{LOUSE}}', 'data:image/svg+xml;base64,' + base64.b64encode(louse).decode())
open(os.path.join(HERE, 'waypoint1_flow.html'), 'w').write(page)
print('ok', len(page))
