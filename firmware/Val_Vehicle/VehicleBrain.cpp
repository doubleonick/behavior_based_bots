#include "VehicleBrain.h"

// Each wire delivers weight x what its sensor feels:
//   excitatory (+1): more stimulus -> more speed
//   inhibitory (-1): more stimulus -> less speed
// If there are only inhibitory wires, the wheel needs something to slow down
// FROM, so it starts at full speed (bias = 1). Otherwise it starts at 0.
// The Key is different: it is a bumper, and drives the wheel itself.
float decideSpeed(Connection wires[], const WireReading readings[], int count, unsigned long nowMs) {
  bool anyExcitatory = false;
  bool anyInhibitory = false;
  float total = 0;

  for (int i = 0; i < count; i++) {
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

  float bias = 0;
  if (anyInhibitory && !anyExcitatory) {
    bias = 1;
  }
  return bias + total;
}
