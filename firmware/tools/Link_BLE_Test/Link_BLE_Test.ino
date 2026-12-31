/*
  Link_BLE_Test - can the notebook send Val a number by Bluetooth?

  One of three small sketches that try different ways to give Val a number from 1 to 64
  (Link_BLE_Test, Link_Picture_Test, Link_Light_Test). Waypoint 8's stacks of cards could
  each be such a number. The page tools/link_bench/ sends the numbers and keeps the score.

  BLE is "Bluetooth Low Energy", the kind a web page can use. It needs Chrome or Edge on
  a computer, and the page has to come from localhost or a website, not from a file.

  Matrix:
    two blue figures, in turn   nobody has joined: this is Val's name (say, "3F")
    a smile                     the page has joined
    two green figures, in turn  the number the page sent

  What the page and Val say to each other (lines of plain text):
    ASK          Val answers "Link_BLE_Test, ready"
    NUMBER 17    Val shows 17 and answers "GOT 17"
    anything else, or a number not from 1 to 64: "WHAT?"

  Serial (115200): what happens, and how much memory is left once Bluetooth is running.

  Needs: FastLED, and NimBLE-Arduino version 2 (Library Manager: "NimBLE-Arduino").
*/
#include <FastLED.h>
#include <NimBLEDevice.h>

// The names (long numbers) of the service and its two ends: a common choice for sending
// text by BLE, called the Nordic UART Service. The page looks for the same ones.
const char* SERVICE = "6E400001-B5A3-F393-E0A9-E50E24DCCA9E";
const char* TO_VAL = "6E400002-B5A3-F393-E0A9-E50E24DCCA9E";
const char* FROM_VAL = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E";

// ---------- The matrix ----------
const int MATRIX_PIN = 27;
const int BUTTON_PIN = 39;
const int LED_BRIGHTNESS = 20;        // keep low: the matrix is very bright and gets warm
CRGB leds[25];

// Small pictures, five rows of five: '#' is lit
const char* SMILE = ".....#.#......#...#.###..";

// The figures 0 to 9 and the letters A to F, five rows of three
const char* FIGURES[16] = {
  "####.##.##.####", ".#.##..#..#.###", "###..#####..###", "###..####..####",
  "#.##.####..#..#", "####..###..####", "####..####.####", "###..#..#..#..#",
  "####.#####.####", "####.####..####", ".#.#.#####.##.#", "##.#.###.#.###.",
  "####..#..#..###", "##.#.##.##.###.", "####..##.#..###", "####..##.#..#.."
};

void clearMatrix() {
  for (int k = 0; k < 25; k++) {
    leds[k] = CRGB(0, 0, 0);
  }
}

void showPicture(const char* picture, CRGB colour) {
  clearMatrix();
  for (int k = 0; k < 25; k++) {
    if (picture[k] == '#') {
      leds[k] = colour;
    }
  }
  FastLED.show();
}

// One figure: on the left of the matrix or, for the second of two, on the right
void showFigure(int figure, bool second, CRGB colour) {
  clearMatrix();
  for (int row = 0; row < 5; row++) {
    for (int column = 0; column < 3; column++) {
      if (FIGURES[figure][row * 3 + column] == '#') {
        int x = column;
        if (second) {
          x = column + 2;
        }
        leds[row * 5 + x] = colour;
      }
    }
  }
  FastLED.show();
}

// Two figures, one after the other, again and again: the first on the left, then the
// second on the right, then a short dark gap
void showTwoFigures(int first, int second, CRGB colour) {
  unsigned long t = millis() % 2000;
  if (t < 800) {
    showFigure(first, false, colour);
  } else if (t < 1600) {
    showFigure(second, true, colour);
  } else {
    clearMatrix();
    FastLED.show();
  }
}

// The number Val was given, in green
void showNumber(int number) {
  showTwoFigures(number / 10, number % 10, CRGB(0, 180, 40));
}

// ---------- Bluetooth ----------
// Bluetooth does its work beside loop(), at any moment. So these functions only write
// down what happened, and loop() deals with it. "volatile" warns the computer that the
// value can change while loop() is looking.
NimBLECharacteristic* fromVal = nullptr;
volatile bool joined = false;
volatile bool lineWaiting = false;
char line[32];                        // the last line the page sent

class JoinedOrLeft : public NimBLEServerCallbacks {
  void onConnect(NimBLEServer* server, NimBLEConnInfo& info) override {
    joined = true;
  }
  void onDisconnect(NimBLEServer* server, NimBLEConnInfo& info, int reason) override {
    joined = false;
  }
};

class LineArrived : public NimBLECharacteristicCallbacks {
  void onWrite(NimBLECharacteristic* characteristic, NimBLEConnInfo& info) override {
    if (lineWaiting) {
      return;                         // the last one isn't dealt with yet
    }
    std::string text = characteristic->getValue();
    strncpy(line, text.c_str(), sizeof(line) - 1);
    line[sizeof(line) - 1] = 0;
    lineWaiting = true;
  }
};

int myName = 0;                       // 0 to 255: shown as two figures, 00 to FF
int number = 0;                       // the number the page sent (0 = none yet)
bool wasJoined = false;

void answer(const char* words) {
  Serial.printf("Val: %s\n", words);
  fromVal->setValue((const uint8_t*)words, strlen(words));
  fromVal->notify();
}

void setup() {
  Serial.begin(115200);
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);

  // Every chip is made with its own number; two figures of it make this Val's name
  uint64_t chip = ESP.getEfuseMac();
  myName = (chip >> 40) & 0xFF;
  char name[12];
  snprintf(name, sizeof(name), "Val %02X", myName);

  NimBLEDevice::init(name);
  NimBLEServer* server = NimBLEDevice::createServer();
  server->setCallbacks(new JoinedOrLeft());
  server->advertiseOnDisconnect(true);            // when the page leaves, be findable again
  NimBLEService* service = server->createService(SERVICE);
  NimBLECharacteristic* toVal = service->createCharacteristic(TO_VAL, NIMBLE_PROPERTY::WRITE);
  toVal->setCallbacks(new LineArrived());
  fromVal = service->createCharacteristic(FROM_VAL, NIMBLE_PROPERTY::NOTIFY);
  server->start();
  NimBLEAdvertising* advertising = NimBLEDevice::getAdvertising();
  advertising->enableScanResponse(true);          // room for the name as well as the service
  advertising->addServiceUUID(SERVICE);
  advertising->setName(name);
  bool started = advertising->start();

  Serial.printf("Link_BLE_Test. My name is \"%s\". Bluetooth %s. Memory left: %u bytes\n", name,
                started ? "is on" : "did NOT start", (unsigned)ESP.getFreeHeap());
}

void loop() {
  if (joined != wasJoined) {
    wasJoined = joined;
    number = 0;
    if (joined) {
      Serial.println("The page has joined");
    } else {
      Serial.println("The page has left");
    }
  }

  if (lineWaiting) {
    int sent = 0;
    if (strncmp(line, "ASK", 3) == 0) {
      answer("Link_BLE_Test, ready");
    } else if (sscanf(line, "NUMBER %d", &sent) == 1 && sent >= 1 && sent <= 64) {
      number = sent;
      char words[16];
      snprintf(words, sizeof(words), "GOT %d", number);
      answer(words);
    } else {
      answer("WHAT?");
    }
    lineWaiting = false;
  }

  if (!joined) {
    showTwoFigures(myName / 16, myName % 16, CRGB(0, 60, 220));
  } else if (number == 0) {
    showPicture(SMILE, CRGB(220, 130, 0));
  } else {
    showNumber(number);
  }
  delay(20);
}
