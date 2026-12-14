

const int analogInPin = A0;
const unsigned long sampleIntervalMs = 1000UL;
const unsigned long averageWindowMs = 10UL * 60UL * 1000UL;

unsigned long lastSampleAt = 0;
unsigned long windowStartAt = 0;
unsigned long sensorSum = 0;
unsigned int sampleCount = 0;

void setup() {
  Serial.begin(115200);
  lastSampleAt = millis();
  windowStartAt = lastSampleAt;
}

void loop() {
  const unsigned long now = millis();

  if (now - lastSampleAt >= sampleIntervalMs) {
    const int sensorValue = analogRead(analogInPin);
    sensorSum += sensorValue;
    sampleCount++;
    lastSampleAt = now;

    Serial.print("Current sensor reading: ");
    Serial.println(sensorValue);
  }

  if (now - windowStartAt >= averageWindowMs) {
    if (sampleCount > 0) {
      Serial.print("{\"window_end_ms\":");
      Serial.print(now);
      Serial.print(",\"average_sensor\":");
      Serial.print(static_cast<float>(sensorSum) / sampleCount, 2);
      Serial.print(",\"samples\":");
      Serial.print(sampleCount);
      Serial.println("}");
    }

    sensorSum = 0;
    sampleCount = 0;
    windowStartAt = now;
  }
}