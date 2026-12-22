// =====================================================================
//  Cell: a nerve cell on the wire (waypoint 5)
// =====================================================================
// A nerve cell (scientists say a neuron) sits on the way from the sensor to the
// wheel. It is quiet until what it is given reaches a level, its threshold. Above
// that, it fires: the further above, the harder, up to as hard as it can (1).
//
//          firing
//            1 |            ______
//              |           /
//              |          /
//            0 |_________/
//              0      threshold    1   what the cell is given
//
// How quickly it goes from quiet to full is its strength:
//   strength 1   a little at a time: a little more in, a little more out
//   strength 20  all at once: just above the threshold it is already at full
//
// The tick's cell (5b) sits ON the wire: only what the cell fires reaches the wheel.
// The toad's cell (5a) sits BESIDE the wire and holds the wire back.
// Each sketch's main tab shows where its cell sits.
//
// This tab is the same in every waypoint sketch that has a nerve cell. Its original
// is in firmware/waypoints/common/.

// How hard the cell fires, from 0 (quiet) to 1 (as hard as it can), when it is given
// "input" (0..1). Below the threshold it is quiet; above it, strength x how far above.
float nerveCell(float input, float threshold, float strength) {
  float firing = strength * (input - threshold);
  if (firing < 0) {
    firing = 0;                      // below its threshold: quiet
  }
  if (firing > 1) {
    firing = 1;                      // it can't fire harder than as hard as it can
  }
  return firing;
}
