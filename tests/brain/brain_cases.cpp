// brain_cases.cpp - runs the brain cases against the real Val's brain
// (firmware/Val_Vehicle/VehicleBrain.cpp). run_brain.py turns cases.json into lines:
//   case <wire count>
//   wire <weight> <place> <threshold> <gain> <time_ms> <self> <against>
//   step <ms> then <in_use> <is_bumper> <felt> for each wire
// and this prints the wheel speed after each step, one per line.
#include <cstdio>
#include <cstring>
#include "VehicleBrain.h"

int main() {
  const int MAX_WIRES = 3;
  Connection wires[MAX_WIRES];
  WireReading readings[MAX_WIRES];
  int count = 0;
  int wiresRead = 0;
  char word[16];

  while (scanf("%15s", word) == 1) {
    if (strcmp(word, "case") == 0) {
      scanf("%d", &count);
      for (int i = 0; i < MAX_WIRES; i++) {
        wires[i] = Connection();       // a fresh wiring, neurons silent
      }
      wiresRead = 0;
    } else if (strcmp(word, "wire") == 0) {
      Connection& w = wires[wiresRead];
      int place = 0;
      scanf("%f %d %f %f %f %f %f", &w.weight, &place, &w.neuron.threshold, &w.neuron.gain,
            &w.neuron.timeMs, &w.neuron.selfWeight, &w.against);
      w.place = (Connection::NeuronPlace)place;
      wiresRead++;
    } else if (strcmp(word, "step") == 0) {
      unsigned long ms = 0;
      scanf("%lu", &ms);
      for (int i = 0; i < count; i++) {
        int inUse = 0;
        int isBumper = 0;
        scanf("%d %d %f", &inUse, &isBumper, &readings[i].felt);
        readings[i].inUse = (inUse != 0);
        readings[i].isBumper = (isBumper != 0);
      }
      printf("%.6f\n", decideSpeed(wires, readings, count, ms));
    }
  }
  return 0;
}
