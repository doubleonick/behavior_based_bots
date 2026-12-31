// Link_BLE_Test, with the page's side coming in as lines: JOIN, LEAVE, WRITE <text>
#include <Arduino.h>
#include <FastLED.h>
#include <iostream>
#include "sketch.cpp"
uint32_t fakeMillis = 0; bool fakeButtonDown = false; FakeSerial Serial; FakeFastLED FastLED;
int main() {
  setup();
  std::string in; NimBLEConnInfo info;
  while (std::getline(std::cin, in)) {
    if (in == "JOIN") { fakeServerCallbacks->onConnect(nullptr, info); }
    else if (in == "LEAVE") { fakeServerCallbacks->onDisconnect(nullptr, info, 0); }
    else if (in.rfind("WRITE ", 0) == 0) { fakeCharacteristic[0].v = in.substr(6); fakeCharacteristic[0].cb->onWrite(&fakeCharacteristic[0], info); }
    for (int k = 0; k < 3; k++) { loop(); fakeMillis += 20; }
  }
}
