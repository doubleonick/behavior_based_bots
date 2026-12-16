// brain_cases.js - runs the brain cases against digital Val's brain
// (web/brain/vehicleBrain.js). Prints the wheel speed after each step, one per line.
//   node tests/brain/brain_cases.js tests/brain/cases.json
const fs = require("fs");
const path = require("path");
const brain = require(path.join(__dirname, "..", "..", "web", "brain", "vehicleBrain.js"));

const PLACES = { none: brain.Connection.NO_NEURON, in_the_wire: brain.Connection.IN_THE_WIRE,
                 against_the_wire: brain.Connection.AGAINST_THE_WIRE };
const cases = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).cases;
const lines = [];

for (let c = 0; c < cases.length; c++) {
  const wires = [];
  const readings = [];
  for (let i = 0; i < cases[c].wires.length; i++) {
    const spec = cases[c].wires[i];
    const w = new brain.Connection();
    w.weight = spec.weight;
    w.place = PLACES[spec.place || "none"];
    if (spec.threshold !== undefined) { w.neuron.threshold = spec.threshold; }
    if (spec.gain !== undefined) { w.neuron.gain = spec.gain; }
    if (spec.time_ms !== undefined) { w.neuron.timeMs = spec.time_ms; }
    if (spec.self !== undefined) { w.neuron.selfWeight = spec.self; }
    if (spec.against !== undefined) { w.against = spec.against; }
    wires.push(w);
    readings.push(new brain.WireReading());
  }
  for (let s = 0; s < cases[c].steps.length; s++) {
    const step = cases[c].steps[s];
    for (let i = 0; i < wires.length; i++) {
      readings[i].inUse = step.readings[i][0];
      readings[i].isBumper = step.readings[i][1];
      readings[i].felt = step.readings[i][2];
    }
    lines.push(brain.decideSpeed(wires, readings, wires.length, step.ms).toFixed(6));
  }
}
console.log(lines.join("\n"));
