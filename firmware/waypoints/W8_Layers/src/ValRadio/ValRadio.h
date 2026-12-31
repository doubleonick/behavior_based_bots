/*
  ValRadio - Val's Bluetooth, kept out of sight like ValBox. Only waypoint 8 has it.

  The notebook (a web page, in Chrome or Edge on a computer) finds Val by name and joins
  it. Then each can send the other lines of plain text, just as over the USB cable.

  BLE is "Bluetooth Low Energy", the kind of Bluetooth a web page can use. The library is
  NimBLE-Arduino, version 2 (Library Manager: "NimBLE-Arduino", by h2zero). The notebook's
  half is web/brain/valLink.js; the long numbers in ValRadio.cpp must be the same there.
*/
#pragma once

// In setup(): be findable, as "Val" and two figures (say, "Val 3F")
void startRadio();

// The two figures of Val's name, as a number from 0 to 255 (3F is 63: see showName() in ValBox)
int radioName();

// Has a notebook joined Val?
bool radioJoined();

// The next letter the notebook sent, or -1 if none is waiting
int letterFromRadio();

// Send the notebook one line of words. Does nothing if no notebook has joined.
void sayByRadio(const char* words);
