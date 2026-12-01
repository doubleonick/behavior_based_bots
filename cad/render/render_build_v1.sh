#!/bin/sh
# Draws Vehicle 1's build steps (2026-11-30; reworked from the owner's photos 2026-12-01): renders each step of val_v1_build.scad
# twice (in colour, and with each part one bright colour so the ink can find where
# parts meet), sketches over them in the notebook's ink and wash (sketch_build.py),
# and writes build_v1/w_<step>.png. Then the mock-up page is made from them.
# Needs OpenSCAD (and xvfb-run on a machine without a screen), Python with numpy,
# scikit-image and Pillow.
#   sh cad/render/render_build_v1.sh        (from the repository's top folder)
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
r() {   # name, OpenSCAD -D settings, camera (elevation, tilt, turn, distance)
    xvfb-run -a openscad -o "$T/$1.png" $2 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    xvfb-run -a openscad -o "$T/$1_id.png" $2 -D ids=1 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    python3 sketch_build.py "$T/$1.png" "$T/$1_id.png" "$T/k_$1.png"
    python3 -c "from PIL import Image; im=Image.open('$T/k_$1.png'); im.resize((720, int(im.height*720/im.width)), Image.LANCZOS).save('build_v1/w_$1.png', optimize=True)"
}
r parts    "-D explode=1"              "40,0,0,500"
r frame    "-D step=1"                 "55,0,-35,300"
r motion   "-D step=2"                 "55,0,-35,300"
r battery  "-D step=3"                 "60,0,-55,300"
r matrix   "-D step=4"                 "55,0,-35,320"
r servo    "-D step=5 -D flip=1"       "55,0,145,320"
r m12      "-D step=6 -D flip=1"       "55,0,-145,320"
r front    "-D step=7"                 "45,0,-35,340"
r done     "-D step=8"                 "50,0,140,340"
python3 ../../web/mockups/guide/make_v1_build.py build_v1 ../../web/mockups/guide/v1_build.html
rm -rf "$T"
