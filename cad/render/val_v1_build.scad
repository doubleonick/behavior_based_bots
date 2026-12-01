// Val (one module, Vehicle 1) for the build steps, reworked from the owner's photos and
// timelapse (2026-12-01). The frame is the v31 CAD; the other parts are simple shapes
// placed from the photos, sizes approximate.
//
// Val's axes: x runs from the front (-) to the back (+), y from Val's left (-) to its
// right (+), z up. The frame's bed is z = 0 to 8.
//
//   step    = how far the build has got (1 to 8, see below)
//   explode = 1: the parts laid out flat, apart
//   flip    = 1: upside down (for the steps underneath)
//   ids     = 1: each part a bright colour of its own (render_build_v1.sh uses it to
//             find where parts meet, for the ink lines)
//
// The steps (as the owner builds it):
//   1 the frame, and two pins into its middle holes (they hold the Motion)
//   2 the Atom Motion onto the two pins
//   3 the battery, + toward the front
//   4 the Atom Matrix on the back end, screen up
//   5 underneath: the servo in its frame on the left, the wheel on it in the middle
//     (a grey pulley with an orange O-ring and a printed black tyre, side by side)
//   6 underneath: the M12 nut in its holder, as far forward as the downward holes go
//   7 the front mount (a 4-pin connector and two long pins), the DLight on it looking
//     up, and the swivel caster on its arm
//   8 the DLight's cable round to the Motion's port
use <../vehicles_v31.scad>
include <../foundational_modules.scad>
step = 8;
flip = 0;
explode = 0;
ids = 0;
$fn = 40;

function C(c, i) = ids ? [[1,0.3,0.3],[0.3,1,0.3],[0.3,0.3,1],[1,1,0.3],[1,0.3,1],[0.3,1,1],
    [1,0.6,0.2],[0.6,0.2,1],[0.2,0.6,0.4],[0.9,0.9,0.9],[0.5,0.5,0.1],[0.1,0.5,0.5],
    [0.8,0.2,0.5],[0.4,0.8,0.1]][i] : c;

BLACK = [0.16,0.16,0.18]; GREY = [0.62,0.63,0.66]; LIGHTGREY = [0.75,0.76,0.78];
WHITE = [0.94,0.93,0.90]; TAN = [0.78,0.70,0.48]; BLUE = [0.23,0.43,0.82];

module frame()  { color(C(BLACK,0)) val_brooks(0); }
module pins()   { for (x = [-8, 8]) color(C([0.1,0.1,0.1],12)) translate([x,0,4]) cylinder(r=2.4, h=12); }
module motion() {                // the Atom Motion lying lengthwise on the bed, its cradle up
    color(C(GREY,1)) difference() {
        translate([-30,-12,8]) cube([52,24,14]);
        translate([-27,-10,16]) cube([40,20,10]);         // the battery's cradle
    }
    color(C([0.85,0.2,0.3],7)) translate([-20,-12.4,11]) cube([28,0.6,5]);   // the S1-S4 labels on its left side
}
module battery() {               // the 18350 cell, + toward the front
    color(C(BLUE,2)) translate([-26,0,25]) rotate([0,90,0]) cylinder(r=9, h=38);
    color(C(LIGHTGREY,9)) translate([-27,0,25]) rotate([0,90,0]) cylinder(r=3, h=1.5);   // the + end
}
module matrix() {                // the Atom Matrix on the back end, screen up
    color(C(LIGHTGREY,3)) translate([14,-12,8]) cube([24,24,26]);
    color(C([0.12,0.12,0.14],4)) translate([16,-10,34]) cube([20,20,0.6]);
    for (r=[0:4]) for (c=[0:4]) if (search([[r,c]], [[1,1],[1,3],[3,1],[3,2],[3,3]])[0] != [])
        color(C([0.35,0.55,1],5)) translate([18+r*3.6,-8+c*3.6,34.4]) cube([2.4,2.4,0.6]);
}
module servo() {                 // the 360 servo in its grey frame, under the left side; its shaft points inward
    color(C([0.13,0.18,0.42],6)) translate([-4,-34,-26]) cube([30,13,26]);
    color(C(GREY,1)) translate([-7,-35,-6]) cube([36,15,4]);                     // its frame's ears
    color(C([0.88,0.15,0.35],7)) translate([2,-34.6,-22]) cube([18,0.8,14]);    // the red "360" label
}
module wheel() {                 // the drive wheel in the middle: pulley + O-ring, printed tyre
    translate([11,0,-14]) rotate([90,0,0]) {
        color(C(GREY,9)) translate([0,0,12]) cylinder(r=15, h=6, center=true);
        color(C([0.95,0.4,0.2],10)) translate([0,0,12]) rotate_extrude() translate([15,0]) circle(r=1.6);
        color(C(BLACK,8)) translate([0,0,3]) cylinder(r=16.5, h=12, center=true);
        color(C(BLACK,8)) for (a=[45:90:315]) translate([7*cos(a),7*sin(a),-3.2]) cylinder(r=2.2, h=0.8);
    }
}
module m12() {                   // the M12 nut in its holder, under the front left, its hole facing out
    color(C(BLACK,11)) translate([-40,-30,-14]) cube([18,14,14]);
    color(C(LIGHTGREY,13)) translate([-31,-30.5,-7]) rotate([90,0,0]) difference() {
        cylinder(r=9.5, h=1, $fn=6, center=true); cylinder(r=5.5, h=2, center=true);
    }
}
module frontmount() {            // the grey 4-pin connector on two long pins in the front holes
    color(C(GREY,9)) translate([-50,-12,0]) cube([6,24,8]);
    for (y=[-8,8]) color(C([0.1,0.1,0.1],12)) translate([-50,y,4]) rotate([0,-90,0]) cylinder(r=2.4, h=6);
}
module dlight() {                // the DLight lying on the mount, its window looking up
    color(C(WHITE,3)) translate([-74,-6,2]) cube([22,24,10]);
    color(C([0.15,0.15,0.17],4)) translate([-66,6,12]) cube([4,6,0.6]);
    color(C([0.7,0.25,0.25],7)) translate([-56,1,5]) cube([4,8,5]);     // its red socket, toward the Motion
}
module caster() {                // the swivel caster: a white arm, a tan upright axle, the wheel trailing
    color(C(WHITE,3)) translate([-62,-26,-2]) cube([14,8,6]);
    color(C(TAN,10)) translate([-58,-22,-14]) cylinder(r=1.8, h=16);
    color(C(TAN,10)) translate([-58,-22,-6]) cylinder(r=3, h=2);
    color(C(GREY,9)) translate([-60,-26,-20]) cube([8,8,7]);
    translate([-52,-22,-22]) rotate([90,0,0]) {
        color(C(BLACK,8)) cylinder(r=8, h=7, center=true);
        color(C(LIGHTGREY,13)) cylinder(r=4.5, h=7.4, center=true);
    }
}
module cable() {                 // the DLight's Grove cable, round the right side to the Motion's port
    color(C(WHITE,3)) for (i=[0:11]) hull() {
        p = function(t) [-54 + 58*t, 14 + 14*sin(180*t), 10 + 4*sin(180*t)];
        translate(p(i/12)) sphere(1.3);
        translate(p((i+1)/12)) sphere(1.3);
    }
}

module laid(v) { if (explode) translate(v) children(); else children(); }
module scene() {
    if (step >= 1 || explode) laid([0,0,0]) frame();
    if (step >= 1 || explode) laid([-60,-42,-4]) pins();
    if (step >= 2 || explode) laid([-25,-78,-8]) motion();
    if (step >= 3 || explode) laid([45,-78,-17]) battery();
    if (step >= 4 || explode) laid([58,-78,-8]) matrix();
    if (step >= 5 || explode) laid([-50,-95,26]) servo();
    if (step >= 5 || explode) laid([-10,-115,30]) wheel();
    if (step >= 6 || explode) laid([70,-98,14]) m12();
    if (step >= 7 || explode) laid([122,-125,0]) frontmount();
    if (step >= 7 || explode) laid([175,-131,0]) dlight();
    if (step >= 7 || explode) laid([200,-100,22]) caster();
    if (step >= 8 && !explode) cable();
}
if (flip) { rotate([180,0,0]) scene(); } else { scene(); }
