// A pretend NimBLE-Arduino 2: just what Link_BLE_Test and W8_Layers' ValRadio use. The test
// plays the page (fakeJoin, fakeLeave, fakeWrite); what Val sends goes to fakeNotified, or is
// printed if the test has none. (Used by tests/host/w8_layers, tests/w8 and tests/link.)
#pragma once
#include <Arduino.h>
#include <string>
struct FakeESP { uint64_t getEfuseMac(){ return 0x3F0000000000ULL; } uint32_t getFreeHeap(){ return 150000; } };
inline FakeESP ESP;
struct NimBLEConnInfo {}; struct NimBLEServer; struct NimBLECharacteristic;
struct NimBLEServerCallbacks { virtual void onConnect(NimBLEServer*, NimBLEConnInfo&){} virtual void onDisconnect(NimBLEServer*, NimBLEConnInfo&, int){} };
struct NimBLECharacteristicCallbacks { virtual void onWrite(NimBLECharacteristic*, NimBLEConnInfo&){} };
enum NIMBLE_PROPERTY { WRITE = 8, NOTIFY = 16 };
struct NimBLECharacteristic { std::string v; NimBLECharacteristicCallbacks* cb=nullptr;
  void setCallbacks(NimBLECharacteristicCallbacks* c){ cb=c; } std::string getValue(){ return v; }
  void setValue(const uint8_t* d, size_t n){ v.assign((const char*)d,n); } bool notify(const uint8_t* d, size_t n);
  bool notify(){ ::printf("NOTIFY %s\n", v.c_str()); fflush(stdout); return true; } };
inline NimBLECharacteristic fakeCharacteristic[2]; inline int fakeCharacteristics=0; inline NimBLEServerCallbacks* fakeServerCallbacks=nullptr;
inline void (*fakeNotified)(const std::string&) = nullptr;
inline bool NimBLECharacteristic::notify(const uint8_t* d, size_t n){ if(fakeNotified){ fakeNotified(std::string((const char*)d,n)); } else { setValue(d,n); notify(); } return true; }
struct NimBLEService { NimBLECharacteristic* createCharacteristic(const char*, int){ return &fakeCharacteristic[fakeCharacteristics++]; } };
struct NimBLEServer { NimBLEService s; void setCallbacks(NimBLEServerCallbacks* c){ fakeServerCallbacks=c; } void advertiseOnDisconnect(bool){} NimBLEService* createService(const char*){ return &s; } void start(){} };
struct NimBLEAdvertising { void enableScanResponse(bool){} void addServiceUUID(const char*){} bool setName(const std::string&){ return true; } bool start(){ return true; } };
struct NimBLEDevice { static void init(const std::string&){} static NimBLEServer* createServer(){ static NimBLEServer s; return &s; } static NimBLEAdvertising* getAdvertising(){ static NimBLEAdvertising a; return &a; } };
inline void fakeJoin(){ NimBLEConnInfo i; fakeServerCallbacks->onConnect(nullptr, i); }
inline void fakeLeave(){ NimBLEConnInfo i; fakeServerCallbacks->onDisconnect(nullptr, i, 0); }
inline void fakeWrite(const std::string& t){ NimBLEConnInfo i; fakeCharacteristic[0].v=t; fakeCharacteristic[0].cb->onWrite(&fakeCharacteristic[0], i); }
