// See ValRadio.h
#include "ValRadio.h"
#include <Arduino.h>
#include <NimBLEDevice.h>
#include <atomic>

namespace {

// The names of the service and its two ends: a common choice for sending text by BLE,
// called the Nordic UART Service. web/brain/valLink.js looks for the same ones.
const char* SERVICE = "6E400001-B5A3-F393-E0A9-E50E24DCCA9E";
const char* TO_VAL = "6E400002-B5A3-F393-E0A9-E50E24DCCA9E";
const char* FROM_VAL = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E";

// Every BLE link can carry 20 letters at a time; a longer line goes in pieces, and the
// notebook joins them up again at the line's end
const size_t PIECE = 20;

NimBLECharacteristic* fromVal = nullptr;
std::atomic<bool> joined{false};

// Bluetooth does its work beside loop(), at any moment. Letters that arrive wait in a
// ring: Bluetooth puts them in at one place, loop() takes them out at another.
// "atomic" keeps the two from seeing a half-finished change.
const int RING = 256;
char ring[RING];
std::atomic<int> putAt{0};
std::atomic<int> takeAt{0};

class JoinedOrLeft : public NimBLEServerCallbacks {
  void onConnect(NimBLEServer*, NimBLEConnInfo&) override {
    joined = true;
  }
  void onDisconnect(NimBLEServer*, NimBLEConnInfo&, int) override {
    joined = false;
  }
};

class LettersArrived : public NimBLECharacteristicCallbacks {
  void onWrite(NimBLECharacteristic* characteristic, NimBLEConnInfo&) override {
    std::string letters = characteristic->getValue();
    for (char letter : letters) {
      int next = (putAt + 1) % RING;
      if (next == takeAt) {
        return;                               // full: the rest is lost (the notebook asks again)
      }
      ring[putAt] = letter;
      putAt = next;
    }
  }
};

}  // namespace

int radioName() {
  // Every chip is made with its own number; the last two figures of it name this Val
  return (int)((ESP.getEfuseMac() >> 40) & 0xFF);
}

void startRadio() {
  char name[12];
  snprintf(name, sizeof(name), "Val %02X", radioName());
  NimBLEDevice::init(name);
  NimBLEServer* server = NimBLEDevice::createServer();
  server->setCallbacks(new JoinedOrLeft());
  server->advertiseOnDisconnect(true);        // when a notebook leaves, be findable again
  NimBLEService* service = server->createService(SERVICE);
  service->createCharacteristic(TO_VAL, NIMBLE_PROPERTY::WRITE)->setCallbacks(new LettersArrived());
  fromVal = service->createCharacteristic(FROM_VAL, NIMBLE_PROPERTY::NOTIFY);
  server->start();
  NimBLEAdvertising* advertising = NimBLEDevice::getAdvertising();
  advertising->enableScanResponse(true);      // room for the name as well as the service
  advertising->addServiceUUID(SERVICE);
  advertising->setName(name);
  if (advertising->start()) {
    Serial.printf("Bluetooth: findable as \"%s\"\n", name);
  } else {
    Serial.println("Bluetooth did NOT start: use the cable");
  }
}

bool radioJoined() {
  return joined;
}

int letterFromRadio() {
  if (takeAt == putAt) {
    return -1;
  }
  char letter = ring[takeAt];
  takeAt = (takeAt + 1) % RING;
  return letter;
}

void sayByRadio(const char* words) {
  if (!joined || fromVal == nullptr) {
    return;
  }
  std::string text = std::string(words) + "\n";
  for (size_t at = 0; at < text.size(); at += PIECE) {
    std::string piece = text.substr(at, PIECE);
    // If Bluetooth is busy, wait a moment and try again, but never hold Val up for long
    for (int tries = 0; tries < 4; tries++) {
      if (fromVal->notify((const uint8_t*)piece.data(), piece.size())) {
        break;
      }
      delay(3);
    }
  }
}
