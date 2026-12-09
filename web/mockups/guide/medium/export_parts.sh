#!/bin/sh
# Exports Vehicle 1's parts (parts.scad) as STLs and packs them into parts.js for the
# digital build mock-up. Needs OpenSCAD 2021 and Python with numpy.
#   sh web/mockups/guide/medium/export_parts.sh     (from anywhere)
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
for p in frame pins motion battery matrix servo pulley tyre m12holder m12nut greybeam m12pins frontpins crossblock dlight caster cable; do
    openscad -o "$T/$p.stl" -D step=0 -D "\$fn=16" -D "part=\"$p\"" parts.scad 2>/dev/null
done
python3 pack_parts.py "$T" parts.js
rm -rf "$T"
