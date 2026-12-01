#!/bin/sh
# Draws Vehicle 1's build steps as LEGO-style instructions (2026-11-30; reworked from the
# owner's photos 2026-12-01): each step of val_v1_build.scad, each part and sub-assembly
# alone for the callouts, rendered twice (in colour, and with each part one bright colour
# so the ink can find where parts meet), then sketched over in the notebook's ink and
# wash (sketch_build.py) into build_v1/. Then the mock-up page is made from them.
# Needs OpenSCAD (and xvfb-run on a machine without a screen), Python with numpy,
# scikit-image and Pillow.
#   sh cad/render/render_build_v1.sh        (from the repository's top folder)
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
r() {   # name, OpenSCAD -D settings, camera (elevation, tilt, turn, distance), width
    xvfb-run -a openscad -o "$T/$1.png" $2 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    xvfb-run -a openscad -o "$T/$1_id.png" $2 -D ids=1 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    python3 sketch_build.py "$T/$1.png" "$T/$1_id.png" "$T/k_$1.png"
    python3 -c "from PIL import Image; im=Image.open('$T/k_$1.png'); w=$4; im.resize((w, int(im.height*w/im.width)), Image.LANCZOS).save('build_v1/w_$1.png', optimize=True)"
}
# the whole set of parts, and each step
r parts    "-D explode=1"              "40,0,0,500"      720
r s1       "-D step=1"                 "55,0,-35,300"    600
r s2       "-D step=2"                 "55,0,-35,300"    600
r s3       "-D step=3"                 "60,0,-55,300"    600
r s4       "-D step=4"                 "55,0,-35,320"    600
r s5       "-D step=5 -D flip=1"       "55,0,145,320"    600
r s6       "-D step=6 -D flip=1"       "55,0,145,320"    600
r s7       "-D step=7 -D flip=1"       "55,0,-145,320"   600
r s8       "-D step=8"                 "45,0,-35,340"    600
r s9       "-D step=9"                 "50,0,140,340"    600
# Val from straight above, front up: the animations' avatar (waypoint 1's windows)
xvfb-run -a openscad -o "$T/top.png" -D step=9 --projection=ortho --imgsize=800,800 --camera=0,0,0,0,0,90,300 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
xvfb-run -a openscad -o "$T/top_id.png" -D step=9 -D ids=1 --projection=ortho --imgsize=800,800 --camera=0,0,0,0,0,90,300 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
python3 sketch_build.py "$T/top.png" "$T/top_id.png" "$T/k_top.png"
python3 -c "from PIL import Image; im=Image.open('$T/k_top.png'); im.resize((int(im.width*240/im.height), 240), Image.LANCZOS).save('build_v1/w_top.png', optimize=True)"
# the parts, alone, for the callouts: all from the same distance and at the same scale,
# so their sizes compare as in LEGO's callouts
ri() {  # name, OpenSCAD -D settings: centred on the part (its bounding box, from an STL)
    openscad -o "$T/$1.stl" $2 val_v1_build.scad 2>/dev/null
    c=$(python3 -c "import re,numpy as np; v=np.array(re.findall(r'vertex\s+(\S+)\s+(\S+)\s+(\S+)',open('$T/$1.stl').read()),float); m=(v.min(0)+v.max(0))/2; print('%.1f,%.1f,%.1f'%tuple(m))")
    xvfb-run -a openscad -o "$T/$1.png" $2 --imgsize=1000,780 --camera=$c,55,0,-35,230 --colorscheme=Tomorrow val_v1_build.scad
    xvfb-run -a openscad -o "$T/$1_id.png" $2 -D ids=1 --imgsize=1000,780 --camera=$c,55,0,-35,230 --colorscheme=Tomorrow val_v1_build.scad
    python3 sketch_build.py "$T/$1.png" "$T/$1_id.png" "$T/k_$1.png"
    python3 -c "from PIL import Image; im=Image.open('$T/k_$1.png'); im.resize((int(im.width*.42), int(im.height*.42)), Image.LANCZOS).save('build_v1/w_$1.png', optimize=True)"
}
for p in pin motion battery matrix servo pulley tyre m12holder m12nut greybeam crossblock frontpins dlight c_42003 c_axle c_conn c_32013 c_short c_conn2 c_wheel; do
    ri "p_$p" "-D show=\"$p\""
done
# the sub-assemblies
r m12sub    "-D show=\"m12sub\""    "55,0,-35,200"   340
r frontsub1 "-D show=\"frontsub1\"" "35,0,-140,200"  340
r frontsub  "-D show=\"frontsub\""  "35,0,-140,200"  340
r castersub "-D show=\"castersub\"" "25,0,-60,200"   340
r castersub2 "-D show=\"castersub\"" "25,0,120,200"   340
python3 ../../web/mockups/guide/make_v1_build.py build_v1 ../../web/mockups/guide/v1_build.html
python3 package_build.py v1          # into the guide: web/guide/art/notebook/build/v1, setup/v1
rm -rf "$T"
