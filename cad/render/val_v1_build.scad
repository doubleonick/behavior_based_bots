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
//   step    = how far the build has got (1 to 9, see below)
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
//   6 underneath: the wheel onto the servo
//   7 underneath: the M12 module across the front, the nut facing down (flush with its
//     shell), just behind the caster; its left tab pegged to the inside row of upward
//     holes, 2 holes in front of the servo, by 2x1 pegs through a grey 1x3 and the tab
//   8 the front: a LEGO cross block (3 with four pins, 48989) on two black 1x2 pins
//     (half in the frame's front, half out the front); the DLight on its upward pins,
//     looking up; the swivel caster (42003, tan axle and connector, 32013, short axle,
//     grey connector, wheel) clicked onto the two long pins' tips
//   9 the DLight's cable round Val's right side to Port B on the Motion
// (show = a part's or sub-assembly's name draws it alone, for the instructions' callouts)
//
// Waypoint 2 (2026-12-02, owner: "refer to waypoint 1 for the left side, then add the
// right side, then join the two"):
//   side    = 1: the right module: the frame and everything under it mirrored (the servo
//             on Val's right); the Motion, battery, Matrix and DLight are the same way
//             round as on the left (bought parts can't be mirrored), so its cable still
//             goes round its right side to Port B
//   pair    = 1: both modules side by side, PAIR mm apart, not joined (the join is still
//             to be drawn: the owner's design)
//   crossed = 1 (with pair): each DLight's cable to the OTHER module's Port B (2b)
use <../vehicles_v31.scad>
include <../foundational_modules.scad>
step = 9;
flip = 0;
explode = 0;
ids = 0;
side = 0;
pair = 0;
crossed = 0;
PAIR = 70;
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
    // (owner, 2026-12-09) the short end, the shaft's end, points in toward the wheel in the
    // middle, and the long end hangs out past the frame: the opposite of the usual mounting
    // with the wheels outside. So the servo is mirrored across its ears (y 24 to 28)
    translate([0,52,0]) mirror([0,1,0]) servo_shape();
}
module servo_shape() {
    color(C([0.13,0.18,0.42],6)) translate([6,12,12]) cube([23,22.5,12.5]);
    color(C(GREY,1)) translate([2,24,12]) cube([31,4,12.5]);                 // its grey frame's ears
    color(C([0.88,0.15,0.35],7)) translate([9,14,24.6]) cube([16,16,0.6]);  // the red "360" label
}
// the drive wheel: a grey pulley with an orange O-ring, and the printed black tyre beside it
module pulley_cad() {
    translate([17,0,18.25]) rotate([90,0,0]) {
        color(C(GREY,9)) translate([0,0,-3.5]) cylinder(r=14.5, h=6, center=true);
        color(C([0.95,0.4,0.2],10)) translate([0,0,-3.5]) rotate_extrude() translate([14.6,0]) circle(r=1.7);
    }
}
module tyre_cad() {
    translate([17,0,18.25]) rotate([90,0,0]) {
        color(C(BLACK,8)) translate([0,0,6.5]) cylinder(r=16.3, h=12, center=true);
        color(C(BLACK,8)) for (a=[45:90:315]) translate([7*cos(a),7*sin(a),12.6]) cylinder(r=2.2, h=0.8);
    }
}
module wheel_cad() { pulley_cad(); tyre_cad(); }

// the M12 module under the front, across the frame (owner, 2026-12-01). Its two black
// 1x3 tabs lie flat, holes up and down; the left one is pegged to the frame's inside row
// of upward-facing holes, starting 2 holes in front of the servo: 2x1 pegs go through a
// grey 1x3, then the tab, then into the frame. The nut faces down, flush with the shell,
// and the grey 1x3's face is flush with the shell's too.
M12X = -24;
module m12_holder_cad() {        // the printed holder: the shell and its two tabs
    translate([M12X,0,0]) {
        for (y=[-16,16]) color(C(BLACK,11)) translate([0,y,16]) rotate([0,0,90]) technic_beam_odd(3);
        color(C(BLACK,11)) difference() {
            translate([-12,-12.5,12]) cube([24,25,16]);
            translate([0,0,20]) cylinder(r=11.2, h=9, $fn=6);
        }
    }
}
module m12_nut_cad() {
    color(C(LIGHTGREY,13)) translate([M12X,0,20]) difference() {
        cylinder(r=11, h=8, $fn=6); translate([0,0,-1]) cylinder(r=6, h=10);
    }
}
module m12_beam_cad() { color(C(GREY,9)) translate([M12X,16,24]) rotate([0,0,90]) technic_beam_odd(3); }
module m12_pins_cad() { for (x=[-8,8]) color(C([0.1,0.1,0.1],12)) translate([M12X+x,16,4]) cylinder(r=2.4, h=24); }
module m12_cad() { m12_holder_cad(); m12_nut_cad(); m12_beam_cad(); m12_pins_cad(); }

// the front (owner, 2026-12-01), in Val's own axes: two black 3L pins, side by side,
// through a LEGO cross block (48989, its four pins up and down): one pin length into the
// frame's front, one length sticking out the front for the caster
PY = [-4, 4];                    // the two black pins' places across Val
module front_pins() { for (y=PY) color(C([0.1,0.1,0.1],12)) translate([-60,y,0]) rotate([0,90,0]) cylinder(r=2.4, h=24); }
module cross_block() {
    color(C(GREY,9)) difference() {
        hull() { for (y=[-8,8]) translate([-48,y,0]) rotate([0,90,0]) cylinder(r=4, h=8, center=true); }
        for (y=PY) translate([-48,y,0]) rotate([0,90,0]) cylinder(r=2.5, h=10, center=true);
    }
    for (y=[-8,8]) color(C(GREY,9)) translate([-48,y,-12]) cylinder(r=2.4, h=24);   // its four pins, up and down
}
module front() { front_pins(); cross_block(); }

// (the caster is drawn in Val's own axes: see "the caster" below)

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
        color(C(r == 3 ? [0.95,0.62,0.15] : [0.35,0.55,1],5)) translate([16+r*3.6,-8+c*3.6,TOP+26.4]) cube([2.4,2.4,0.6]);   // blue eyes, amber mouth
}
module dlight() {                // the DLight on the cross block's top pins, looking up: rounded corners,
                                 // a slit for the sensor near the front, its two pin holes, its socket at the back
    color(C(WHITE,3)) difference() {
        hull() { for (x=[-65,-42.5]) for (y=[-7,7]) translate([x,y,TOP]) cylinder(r=5, h=10); }   // about 32 x 24, well rounded; 8 mm behind the pin holes
        for (y=[-8,8]) translate([-48,y,TOP-1]) cylinder(r=2.5, h=12);              // its two pin holes, onto the block's pins
    }
    color(C([0.6,0.6,0.62],9)) for (y=[-8,8]) translate([-48,y,TOP+9.4]) difference() { cylinder(r=3.4, h=0.8); cylinder(r=2.5, h=2); }
    color(C([0.12,0.12,0.14],4)) translate([-63,-0.9,TOP+10]) cube([7,1.8,0.6]);  // the sensor's slit, on the middle line
    color(C([0.78,0.2,0.2],7)) translate([-45.5,-5,TOP+9.6]) cube([8,10,1]);    // its red cable socket, 10 mm across, behind the pin holes
}
module cable() {                 // the DLight's cable, round Val's right side to Port B
    color(C(WHITE,3)) for (i=[0:11]) {
        hull() {
            translate([-40 + 40*i/12, 10 + 16*sin(180*i/12), TOP+5]) sphere(1.3);
            translate([-40 + 40*(i+1)/12, 10 + 16*sin(180*(i+1)/12), TOP+5]) sphere(1.3);
        }
    }
}

// ---------- the caster (owner, 2026-12-01), in Val's own axes, top to bottom ----------
// a white 42003 (axle and pin connector perpendicular 3L, 2 pin holes) clicked onto the
// two long pins sticking out of the front; a tan capped axle down through its cross
// hole, clamped below by a tan axle connector; a grey 32013 (axle and pin connector
// angled #1) on the axle's bottom; a short capped axle across through the 32013 (free to
// spin in its pin hole), a light grey axle connector, then the wheel.
CX = -56;                        // the caster's upright axle: through the 42003's end hole
CY = -12;
module c_42003() {               // white, 3L: two pin holes side by side (onto the black pins' tips), the axle hole at the end
    color(C(WHITE,3)) difference() {
        hull() { for (y=[PY[0], PY[1], CY]) translate([CX,y,0]) rotate([0,90,0]) cylinder(r=4, h=8, center=true); }
        for (y=PY) translate([CX,y,0]) rotate([0,90,0]) cylinder(r=2.5, h=10, center=true);
        translate([CX,CY,0]) cube([1.8,4.8,10], center=true); translate([CX,CY,0]) cube([4.8,1.8,10], center=true);
    }
}
module c_axle()  { color(C(TAN,10)) { translate([CX,CY,-27]) cylinder(r=2.2, h=33); translate([CX,CY,5]) cylinder(r=3, h=1.5); } }
module c_conn()  { color(C(TAN,10)) translate([CX,CY,-12]) cylinder(r=3.6, h=7); }
module c_32013() {               // grey, angled #1: its axle hole (up) and pin hole (across) in line, at 90 degrees
    color(C(GREY,9)) {
        hull() { translate([CX,CY,-26.5]) sphere(4); translate([CX+8,CY,-26.5]) sphere(4); }
        translate([CX,CY,-30.5]) cylinder(r=4, h=8);
        translate([CX+8,CY,-26.5]) rotate([90,0,0]) cylinder(r=4, h=8, center=true);
    }
}
WX = CX + 8;                     // the wheel, right under the middle of the DLight
module c_short() { color(C(TAN,10)) { translate([WX,CY-5,-26.5]) rotate([-90,0,0]) cylinder(r=2.2, h=22); translate([WX,CY-6,-26.5]) rotate([-90,0,0]) cylinder(r=3, h=1.5); } }
module c_conn2() { color(C(LIGHTGREY,13)) translate([WX,CY+4,-26.5]) rotate([-90,0,0]) cylinder(r=3.6, h=7); }
module c_wheel() {
    translate([WX,CY+15,-26.5]) rotate([90,0,0]) {
        color(C(BLACK,8)) cylinder(r=8, h=7, center=true);
        color(C(LIGHTGREY,13)) cylinder(r=4.5, h=7.4, center=true);
    }
}
module caster() { c_42003(); c_axle(); c_conn(); c_32013(); c_short(); c_conn2(); c_wheel(); }

module laid(v) { if (explode) translate(v) children(); else children(); }
// under: 1 to mirror the frame and what is under it (the right module)
module under(m) { mirror([0, m, 0]) children(); }
module scene(m = side, cab = true) {
    if (step >= 1 || explode) laid([0,0,0]) under(m) turned() frame_cad();
    if (step >= 1 || explode) laid([-70,-40,-2]) pins();
    if (step >= 2 || explode) laid([-14,-80,-4]) motion();
    if (step >= 3 || explode) laid([66,-80,-20]) battery();
    if (step >= 4 || explode) laid([66,-80,-18]) matrix();
    if (step >= 5 || explode) laid([-66,-112,20]) under(m) turned() servo_cad();
    if (step >= 6 || explode) laid([-24,-142,18]) under(m) turned() wheel_cad();
    if (step >= 7 || explode) laid([78,-142,14]) under(m) turned() m12_cad();
    if (step >= 8 || explode) laid([150,-142,0]) front();
    if (step >= 8 || explode) laid([182,-80,-4]) dlight();
    if (step >= 8 || explode) laid([200,-124,30]) under(m) caster();
    if (step >= 9 && !explode && cab) cable();
}
// a cable from a to b, rising over the top in between (for the crossed pair)
module cable_over(a, b, rise) {
    n = 16;
    color(C(WHITE,3)) for (i=[0:n-1]) {
        hull() {
            for (k=[i, i+1]) translate(a + (b - a) * k / n + [0, 0, rise * sin(180 * k / n)]) sphere(1.3);
        }
    }
}
// both modules side by side: the left one as built, the right one mirrored underneath
module pair_scene() {
    translate([0, -PAIR/2, 0]) scene(0, !crossed);
    translate([0, PAIR/2, 0]) scene(1, !crossed);
    if (crossed && step >= 9) {
        // the left DLight to the right module's Port B, the right DLight to the left's
        cable_over([-40, -PAIR/2, TOP+10], [0, PAIR/2 + 13, TOP+8], 14);
        cable_over([-40, PAIR/2, TOP+10], [0, -PAIR/2 + 13, TOP+8], 22);
    }
}
// show = "" for the build; or one part, or one sub-assembly, alone (for the callouts)
show = "";
module piece() {
    if (show == "pin")        { pins(); }
    if (show == "motion")     { motion(); }
    if (show == "battery")    { battery(); }
    if (show == "matrix")     { matrix(); }
    if (show == "servo")      { turned() servo_cad(); }
    if (show == "pulley")     { turned() pulley_cad(); }
    if (show == "tyre")       { turned() tyre_cad(); }
    if (show == "m12holder")  { m12_holder_cad(); }
    if (show == "m12nut")     { m12_nut_cad(); }
    if (show == "m12sub")     { m12_holder_cad(); m12_nut_cad(); }
    if (show == "greybeam")   { m12_beam_cad(); }
    if (show == "crossblock") { cross_block(); }
    if (show == "frontpins")  { front_pins(); }
    if (show == "frontsub")   { front(); dlight(); }
    if (show == "frontsub1")  { front(); }
    if (show == "dlight")     { dlight(); }
    if (show == "c_42003")    { c_42003(); }
    if (show == "c_axle")     { c_axle(); }
    if (show == "c_conn")     { c_conn(); }
    if (show == "c_32013")    { c_32013(); }
    if (show == "c_short")    { c_short(); }
    if (show == "c_conn2")    { c_conn2(); }
    if (show == "c_wheel")    { c_wheel(); }
    if (show == "castersub")  { caster(); }
}
if (show != "") { piece(); }
else if (pair) { if (flip) { rotate([180,0,0]) pair_scene(); } else { pair_scene(); } }
else if (flip) { rotate([180,0,0]) scene(); } else { scene(); }
