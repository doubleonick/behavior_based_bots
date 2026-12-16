// vehicleBrain.js - what digital Val decides.
//
// The twin of the real Val's brain: firmware/Val_Vehicle/VehicleBrain.h/.cpp, with
// Neuron.h and Connection.h. Same names, same steps, line for line, so "this line in
// the browser is this line on Val" stays true. Change one, change the other, and run
// python tests/host/run.py: tests/brain/ checks both give the same answers.
//
// Plain JavaScript on purpose (no map / filter / arrow functions): it should read like
// the C++ it mirrors. Works as a <script> in the guide and as a module in Node.

// ---- Neuron: one nerve cell (Neuron.h) ----
class Neuron {
  constructor() {
    this.threshold = 0.5;
    this.gain = 1.0;
    this.timeMs = 100.0;
    this.selfWeight = 0.0;
    this._output = 0;
    this._lastMs = 0;
  }

  // Give the neuron its input and the time now (ms). Returns how hard it fires, 0..1.
  update(input, nowMs) {
    const elapsedMs = nowMs - this._lastMs;
    this._lastMs = nowMs;

    const drive = input + this.selfWeight * this._output;

    let target = this.gain * (drive - this.threshold);
    if (target < 0) {
      target = 0;                      // silent below the threshold
    }
    if (target > 1) {
      target = 1;                      // it cannot fire harder than its ceiling
    }

    // Move part of the way from where it is to the target.
    let part = 1;
    if (this.timeMs > 0 && elapsedMs < this.timeMs) {
      part = elapsedMs / this.timeMs;
    }
    this._output = this._output + part * (target - this._output);
    return this._output;
  }

  output() {
    return this._output;
  }

  reset() {
    this._output = 0;
  }
}

// ---- Connection: one wire from a sensor to the wheel (Connection.h) ----
class Connection {
  constructor() {
    this.weight = 1.0;                 // +1 excitatory, -1 inhibitory, 0 not connected
    this.place = Connection.NO_NEURON;
    this.neuron = new Neuron();
    this.against = 2.0;                // AGAINST_THE_WIRE: how strongly the neuron holds back
    this._passed = 0;
  }

  // What this wire delivers to the wheel, given what its sensor feels and the time now
  deliver(felt, nowMs) {
    if (this.place === Connection.IN_THE_WIRE) {
      this._passed = this.neuron.update(felt, nowMs);
    } else if (this.place === Connection.AGAINST_THE_WIRE) {
      this._passed = felt - this.against * this.neuron.update(felt, nowMs);
      if (this._passed < 0) {
        this._passed = 0;              // held back completely: nothing gets through
      }
    } else {
      this._passed = felt;             // no neuron: straight through
    }
    return this.weight * this._passed;
  }

  passed() {
    return this._passed;
  }
}
Connection.NO_NEURON = 0;
Connection.IN_THE_WIRE = 1;
Connection.AGAINST_THE_WIRE = 2;

// ---- WireReading: what one wire brings the brain this moment (VehicleBrain.h) ----
class WireReading {
  constructor() {
    this.inUse = false;                // the wire is set up and its sensor is plugged in
    this.isBumper = false;             // the Key: a bumper, not a sense
    this.felt = 0;                     // what the sensor feels, 0..1 (the Key: 1 = pressed)
  }
}

// ---- decideSpeed: the brain (VehicleBrain.cpp) ----
// How fast the wheel should turn: 1 = full speed forwards, -1 = full speed backwards.
function decideSpeed(wires, readings, count, nowMs) {
  let anyExcitatory = false;
  let anyInhibitory = false;
  let total = 0;

  for (let i = 0; i < count; i++) {
    if (!readings[i].inUse) {
      continue;                        // nothing plugged in, or not set up yet
    }
    if (readings[i].isBumper) {
      // + wire: forwards (+1) until pressed, then backwards (-1). - wire: the opposite.
      total += wires[i].weight * (1 - 2 * readings[i].felt);
      continue;                        // not counted for the bias
    }
    total += wires[i].deliver(readings[i].felt, nowMs);
    if (wires[i].weight > 0) {
      anyExcitatory = true;
    }
    if (wires[i].weight < 0) {
      anyInhibitory = true;
    }
  }

  let bias = 0;
  if (anyInhibitory && !anyExcitatory) {
    bias = 1;
  }
  return bias + total;
}

if (typeof module !== "undefined") {
  module.exports = { Neuron, Connection, WireReading, decideSpeed };
}
