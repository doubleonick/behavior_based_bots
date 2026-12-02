#!/bin/sh
# Draws waypoint 2's build (2026-12-02) the way render_build_v1.sh draws Vehicle 1's:
# the owner's outline: "refer to waypoint 1 for the left side; then add the right side;
# finally join the two and illustrate setup x2"; for 2b, the DLight cables swapped across.
#   r5 to r9   the right module's steps, mirrored underneath (val_v1_build.scad side=1)
#   pair       both modules side by side (the join itself is still to be drawn)
#   cross      both, each DLight's cable to the other module's Port B (2b)
#   top2       both from straight above, front up: the two-wheeled Val in the windows
# The parts, the sub-assemblies and the setup photos are Vehicle 1's (package_build.py v2
# copies them in). Needs what render_build_v1.sh needs.
#   sh cad/render/render_build_v2.sh        (from the repository's top folder)
set -e
cd "$(dirname "$0")"
mkdir -p build_v2
T=$(mktemp -d)
r() {   # name, OpenSCAD -D settings, camera (elevation, tilt, turn, distance), width
    xvfb-run -a openscad -o "$T/$1.png" $2 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    xvfb-run -a openscad -o "$T/$1_id.png" $2 -D ids=1 --imgsize=1000,780 --camera=0,0,0,$3 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
    python3 sketch_build.py "$T/$1.png" "$T/$1_id.png" "$T/k_$1.png"
    python3 -c "from PIL import Image; im=Image.open('$T/k_$1.png'); w=$4; im.resize((w, int(im.height*w/im.width)), Image.LANCZOS).save('build_v2/w_$1.png', optimize=True)"
}
# the right module: Vehicle 1's steps 5 to 9, seen from the mirrored side
r r5    "-D step=5 -D flip=1 -D side=1"  "55,0,-145,320"   600
r r6    "-D step=6 -D flip=1 -D side=1"  "55,0,-145,320"   600
r r7    "-D step=7 -D flip=1 -D side=1"  "55,0,145,320"    600
r r8    "-D step=8 -D side=1"            "45,0,35,340"     600
r r9    "-D step=9 -D side=1"            "50,0,-140,340"   600
# the two side by side; then with the cables crossed
r pair  "-D step=9 -D pair=1"            "50,0,-35,420"    620
r cross "-D step=9 -D pair=1 -D crossed=1" "60,0,-20,420"  620
# both from straight above, front up
xvfb-run -a openscad -o "$T/top2.png" -D step=9 -D pair=1 --projection=ortho --imgsize=800,800 --camera=0,0,0,0,0,90,300 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
xvfb-run -a openscad -o "$T/top2_id.png" -D step=9 -D pair=1 -D ids=1 --projection=ortho --imgsize=800,800 --camera=0,0,0,0,0,90,300 --viewall --autocenter --colorscheme=Tomorrow val_v1_build.scad
python3 sketch_build.py "$T/top2.png" "$T/top2_id.png" "$T/k_top2.png"
python3 -c "from PIL import Image; im=Image.open('$T/k_top2.png'); im.resize((int(im.width*240/im.height), 240), Image.LANCZOS).save('build_v2/w_top2.png', optimize=True)"
python3 package_build.py v2          # into the guide: web/guide/art/notebook/build/v2, setup/v2
rm -rf "$T"
