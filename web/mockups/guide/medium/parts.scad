// Vehicle 1's parts one at a time, each where it sits on the finished Val (Val's axes: x front
// (-) to back (+), y left (-) to right (+), z up), for the digital build puzzle's mock-up.
// The geometry is cad/render/val_v1_build.scad's; this file only picks a part and places it as
// that file's scene() does. export_parts.sh writes each as an STL.
include <../../../../cad/render/val_v1_build.scad>
part = "";
module put() {
    if (part == "frame")     { turned() frame_cad(); }
    if (part == "pins")      { pins(); }
    if (part == "motion")    { motion(); }
    if (part == "battery")   { battery(); }
    if (part == "matrix")    { matrix(); }
    if (part == "servo")     { turned() servo_cad(); }
    if (part == "pulley")    { turned() pulley_cad(); }
    if (part == "tyre")      { turned() tyre_cad(); }
    if (part == "m12holder") { turned() m12_holder_cad(); }
    if (part == "m12nut")    { turned() m12_nut_cad(); }
    if (part == "greybeam")  { turned() m12_beam_cad(); }
    if (part == "m12pins")   { turned() m12_pins_cad(); }
    if (part == "frontpins") { front_pins(); }
    if (part == "crossblock"){ cross_block(); }
    if (part == "dlight")    { dlight(); }
    if (part == "caster")    { caster(); }
    if (part == "cable")     { cable(); }
}
put();
