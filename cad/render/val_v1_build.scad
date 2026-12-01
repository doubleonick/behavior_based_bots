// Val (one module, Vehicle 1) for the build steps, from the owner's photos, timelapse
// and corrections (2026-12-01). The frame is the v31 CAD (val_brooks), used UPSIDE DOWN:
// the CAD's bottom face is the top Val's Motion sits on, and the beams that rise in the
// CAD hang underneath. The bought parts are simple shapes; sizes approximate.
//
// Val's axes (what the drawings show): x from the front (-) to the back (+), y from
// Val's left (-) to its right (+), z up. Parts under the frame are placed in the CAD's
// own axes (module under_frame) and turned over with it: there the CAD's +z is down
// and its +y is Val's left.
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
//   4 the Atom Matrix plugged onto the back end of the Motion, screen up
//   5 underneath: the servo lying on its broad side on the upward-facing (in the CAD)
//     1x5 at the back left, pointing inward; the wheel on it over the middle, toward the
//     back, almost touching the back beams (a grey pulley with an orange O-ring and a
//     printed black tyre, the gap between them on the frame's middle line)
//   6 underneath: the M12 module across the front, the nut facing down (flush with its
//     shell), just behind the caster; its left tab pegged to the inside row of upward
//     holes, 2 holes in front of the servo, by 2x1 pegs through a grey 1x3 and the tab
//   7 the front: a LEGO cross block (3 with four pins, 48989) on two black 1x2 pins
//     (half in the frame's front, half out the front); the DLight on its upward pins,
//     looking up; the swivel caster on its left downward pin and a black 1x3 with a pin
//   8 the DLight's cable round Val's right side to Port B on the Motion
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
TOP = 4;                         // the frame's top face (the CAD's bottom face, turned over)
FLOOR = -34.5;                   // where both wheels touch the floor

// ---------- turned over with the frame: given in the CAD's axes (+z down, +y Val's left) ----------
module turned() { rotate([180,0,0]) children(); }
module frame_cad()  { color(C(BLACK,0)) val_brooks(0); }
module servo_cad() {             // on its broad side on the 1x5 at the back left, its shaft pointing inward
    color(C([0.13,0.18,0.42],6)) translate([6,12,12]) cube([23,22.5,12.5]);
    color(C(GREY,1)) translate([2,24,12]) cube([31,4,12.5]);                 // its grey frame's ears
    color(C([0.88,0.15,0.35],7)) translate([9,14,24.6]) cube([16,16,0.6]);  // the red "360" label
}
module wheel_cad() {             // over the middle, toward the back: pulley + O-ring, then the printed tyre
    translate([17,0,18.25]) rotate([90,0,0]) {
        color(C(GREY,9)) translate([0,0,-3.5]) cylinder(r=14.5, h=6, center=true);
        color(C([0.95,0.4,0.2],10)) translate([0,0,-3.5]) rotate_extrude() translate([14.6,0]) circle(r=1.7);
        color(C(BLACK,8)) translate([0,0,6.5]) cylinder(r=16.3, h=12, center=true);
        color(C(BLACK,8)) for (a=[45:90:315]) translate([7*cos(a),7*sin(a),12.6]) cylinder(r=2.2, h=0.8);
    }
}
module m12_cad() {               // the M12 module under the front, across the frame (owner, 2026-12-01)
    // Its two black 1x3 tabs lie flat, holes up and down. The left one is pegged to the
    // frame's inside row of upward-facing holes, starting 2 holes in front of the
    // servo: 2x1 pegs go through a grey 1x3, then the tab, then into the frame. The
    // shell sits across the middle; the nut faces down, flush with the shell.
    translate([-24,0,0]) {
        for (y=[-16,16]) color(C(BLACK,11)) translate([0,y,16]) rotate([0,0,90]) technic_beam_odd(3);   // along the frame
        color(C(BLACK,11)) difference() {
            translate([-12,-12.5,8]) cube([24,25,16]);
            translate([0,0,16]) cylinder(r=11.2, h=9, $fn=6);
        }
        color(C(LIGHTGREY,13)) translate([0,0,16]) difference() {
            cylinder(r=11, h=8, $fn=6); translate([0,0,-1]) cylinder(r=6, h=10);
        }
        color(C(GREY,9)) translate([0,16,24]) rotate([0,0,90]) technic_beam_odd(3);
        for (x=[-8,8]) color(C([0.1,0.1,0.1],12)) translate([x,16,4]) cylinder(r=2.4, h=24);
    }
}
module front_cad() {             // the cross block on two black 1x2 pins in the frame's front
    for (y=[-8,8]) color(C([0.1,0.1,0.1],12)) translate([-60,y,0]) rotate([0,90,0]) cylinder(r=2.4, h=16);
    color(C(GREY,9)) translate([-52,-12,-4]) cube([8,24,8]);
    for (y=[-8,8]) color(C(GREY,9)) translate([-48,y,-12]) cylinder(r=2.4, h=24);   // its four pins, up and down
}
module caster_cad() {            // the swivel caster, front left, its wheel trailing
    color(C([0.1,0.1,0.1],12)) translate([-56,6,4]) cube([8,24,8]);           // the black 1x3 (and its pin)
    color(C(WHITE,3)) translate([-66,10,12]) cube([20,8,6]);                   // the white arm
    color(C(TAN,10)) translate([-62,14,12]) cylinder(r=1.8, h=12);             // the upright axle
    color(C(TAN,10)) translate([-62,14,17]) cylinder(r=3, h=2);
    color(C(GREY,9)) translate([-66,10,22]) cube([8,8,6]);
    translate([-56,14,-FLOOR-8]) rotate([90,0,0]) {
        color(C(BLACK,8)) cylinder(r=8, h=7, center=true);
        color(C(LIGHTGREY,13)) cylinder(r=4.5, h=7.4, center=true);
    }
}

// ---------- on top: Val's own axes ----------
module pins()   { for (y=[-8,8]) color(C([0.1,0.1,0.1],12)) translate([16,y,TOP-6]) cylinder(r=2.4, h=12); }
module motion() {                // the Atom Motion lying lengthwise, filling the frame from end beam to end beam
    color(C(GREY,1)) difference() {
        translate([-36,-12,TOP]) cube([72,24,14]);
        translate([-33,-10,TOP+7]) cube([42,20,10]);        // the battery's cradle
    }
    color(C([0.85,0.2,0.3],7)) translate([-24,-12.4,TOP+4]) cube([36,0.6,5]);   // its S1-S4 labels, on the left
    color(C(WHITE,3)) translate([-4,12,TOP+6]) cube([8,1.5,5]);                 // Port B, on the right
}
module battery() {               // the 18350 cell, + toward the front
    color(C(BLUE,2)) translate([-30,0,TOP+16]) rotate([0,90,0]) cylinder(r=9, h=35);
    color(C(LIGHTGREY,9)) translate([-31,0,TOP+16]) rotate([0,90,0]) cylinder(r=3, h=1.5);
}
module matrix() {                // the Atom Matrix plugged onto the back end of the Motion
    color(C(LIGHTGREY,3)) translate([12,-12,TOP+14]) cube([24,24,12]);
    color(C([0.12,0.12,0.14],4)) translate([14,-10,TOP+26]) cube([20,20,0.6]);
    for (r=[0:4]) for (c=[0:4]) if (search([[r,c]], [[1,1],[1,3],[3,1],[3,2],[3,3]])[0] != [])
        color(C([0.35,0.55,1],5)) translate([16+r*3.6,-8+c*3.6,TOP+26.4]) cube([2.4,2.4,0.6]);
}
module dlight() {                // the DLight on the cross block's upward pins, looking up
    color(C(WHITE,3)) translate([-62,-12,TOP]) cube([24,24,10]);
    color(C([0.15,0.15,0.17],4)) translate([-58,-3,TOP+10]) cube([4,6,0.6]);
    color(C([0.7,0.25,0.25],7)) translate([-42,2,TOP+2]) cube([4,8,5]);     // its socket, toward the Motion
}
module cable() {                 // the DLight's cable, round Val's right side to Port B
    color(C(WHITE,3)) for (i=[0:11]) {
        hull() {
            translate([-40 + 40*i/12, 10 + 16*sin(180*i/12), TOP+5]) sphere(1.3);
            translate([-40 + 40*(i+1)/12, 10 + 16*sin(180*(i+1)/12), TOP+5]) sphere(1.3);
        }
    }
}

module laid(v) { if (explode) translate(v) children(); else children(); }
module scene() {
    if (step >= 1 || explode) laid([0,0,0]) turned() frame_cad();
    if (step >= 1 || explode) laid([-70,-40,-2]) pins();
    if (step >= 2 || explode) laid([-14,-80,-4]) motion();
    if (step >= 3 || explode) laid([66,-80,-20]) battery();
    if (step >= 4 || explode) laid([66,-80,-18]) matrix();
    if (step >= 5 || explode) laid([-66,-112,20]) turned() servo_cad();
    if (step >= 5 || explode) laid([-24,-142,18]) turned() wheel_cad();
    if (step >= 6 || explode) laid([78,-142,14]) turned() m12_cad();
    if (step >= 7 || explode) laid([150,-142,0]) turned() front_cad();
    if (step >= 7 || explode) laid([182,-80,-4]) dlight();
    if (step >= 7 || explode) laid([200,-124,10]) turned() caster_cad();
    if (step >= 8 && !explode) cable();
}
if (flip) { rotate([180,0,0]) scene(); } else { scene(); }
