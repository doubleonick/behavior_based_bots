// Val (one module, Vehicle 1) for the build steps: the v31 frame from the CAD, the
// other parts as simple shapes placed from the owner's photos (2026-11-30). Sizes of
// the bought parts are approximate. step = how far the build has got (2 to 6);
// explode = 1 lays the parts out flat; sub = 1 shows only the Motion, battery and
// Matrix; flip = 1 shows it upside down (the M12 underneath, as the owner builds it).
// render_build_v1.sh renders the steps and sketches over them.
use <../vehicles_v31.scad>
include <../foundational_modules.scad>
step = 6;
flip = 0;
explode = 0;
ids = 0;           // 1: each part one bright colour of its own (for finding where parts meet)       // 1: the parts laid out apart (step 0)
$fn = 40;

function C(c, i) = ids ? [[1,0.3,0.3],[0.3,1,0.3],[0.3,0.3,1],[1,1,0.3],[1,0.3,1],[0.3,1,1],[1,0.6,0.2],[0.6,0.2,1],[0.2,0.6,0.4],[0.9,0.9,0.9],[0.5,0.5,0.1],[0.1,0.5,0.5]][i] : c;
module frame()   { color(C([0.16,0.16,0.18],0)) val_brooks(0); }
module motion()  {           // the Atom Motion: a grey cradle, battery on top, the Matrix at the rear end
    color(C([0.62,0.63,0.66],1)) difference() {
        translate([-34,-12,2]) cube([52,24,16]);
        translate([-31,-10,12]) cube([46,20,10]);      // the battery's cradle
    }
    color(C([0.62,0.63,0.66],1)) translate([18,-12,2]) cube([4,24,16]);
}
module battery() { color(C([0.23,0.43,0.82],2)) translate([-30,0,17]) rotate([0,90,0]) cylinder(r=9, h=44); }
module matrix() {           // the Atom Matrix: a 24 mm square, its face up
    color(C([0.72,0.73,0.76],3)) translate([18,-12,2]) cube([24,24,24]);
    color(C([0.12,0.12,0.14],4)) translate([20,-10,26]) cube([20,20,0.6]);
    for (r=[0:4]) for (c=[0:4]) if (search([[r,c]], [[1,1],[1,3],[3,1],[3,2],[3,3]])[0] != [])
        color(C([0.5,0.9,0.5],5)) translate([22+c*4,-8+r*4,26.4]) cube([2.4,2.4,0.6]);
}
module servo() {            // the 360° servo, hanging on the outer side at the rear
    color(C([0.13,0.18,0.42],6)) translate([2,26,-20]) cube([30,12,28]);
    color(C([0.85,0.2,0.3],7)) translate([6,37.6,-16]) cube([22,0.8,16]);    // its red label
}
module wheel() {            // the wheel, outside the servo
    color(C([0.1,0.1,0.11],8)) translate([10,46,-6]) rotate([90,0,0]) cylinder(r=17, h=8, center=true);
    color(C([0.6,0.6,0.62],9)) translate([10,50.5,-6]) rotate([90,0,0]) cylinder(r=7, h=1.5, center=true);
}
module m12() {              // the M12 nut in its holder, under the chassis
    color(C([0.16,0.16,0.18],10)) translate([0,-6,-12]) cube_rounded(26, 24, 8, 8);
    color(C([0.75,0.76,0.78],11)) translate([0,-6,-12.5]) difference() {
        cylinder(r=11, h=8, $fn=6, center=true);
        cylinder(r=6, h=10, center=true);
    }
}
module caster() {           // two small wheels on a Technic arm, under the front
    color(C([0.6,0.6,0.62],9)) translate([-46,-14,-14]) cube([6,28,6]);
    for (y=[-12,12]) color(C([0.1,0.1,0.11],8)) translate([-43,y,-17]) rotate([90,0,0]) cylinder(r=6, h=5, center=true);
}
module dlight() {           // the DLight at the front, looking up
    color(C([0.94,0.94,0.92],3)) translate([-56,-10,0]) cube([10,20,22]);
    color(C([0.15,0.15,0.17],4)) translate([-51,0,22.2]) cylinder(r=3, h=0.6);
}

// laid out flat, apart (explode = 1); or put together up to this step; or (sub = 1)
// just the Motion with its battery and the Matrix
sub = 0;
module laid(v) { if (explode) translate(v) children(); else children(); }
module scene() {
    if (sub) { motion(); battery(); matrix(); }
    else {
        if (step >= 2 || explode) laid([0,0,0]) frame();
        if (step >= 2 || explode) laid([-32,-70,0]) motion();
        if (step >= 2 || explode) laid([43,-70,-8]) battery();
        if (step >= 2 || explode) laid([65,-70,0]) matrix();
        if (step >= 3 || explode) laid([-87,-172,20]) servo();
        if (step >= 3 || explode) laid([-35,-186,23]) wheel();
        if (step >= 4 || explode) laid([20,-134,16]) m12();
        if (step >= 4 || explode) laid([108,-140,21]) caster();
        if (step >= 5 || explode) laid([161,-140,0]) dlight();
    }
}
if (flip) { rotate([180,0,0]) scene(); } else { scene(); }
