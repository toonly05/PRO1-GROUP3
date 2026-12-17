const int analogInPin = A0;
const int quietBaseline = 40;
const int sensorMaximum = 1024;
const unsigned int maximumActivityLevel = 70;
const unsigned long sampleIntervalMs = 250UL;
const unsigned long serialReportIntervalMs = 1000UL;
const unsigned long averageWindowMs = 10UL * 60UL * 1000UL;

unsigned long lastSampleAt = 0;
unsigned long lastSerialReportAt = 0;
unsigned long windowStartAt = 0;
unsigned long sensorSum = 0;
unsigned long activityLevelSum = 0;
unsigned long sampleCount = 0;
int latestSensorValue = quietBaseline;
unsigned long latestActivityHundredths = 0;

void setup() {
  Serial.begin(115200);
  lastSampleAt = millis();
  lastSerialReportAt = lastSampleAt;
  windowStartAt = lastSampleAt;
}

void loop() {
  const unsigned long now = millis();

  if (now - lastSampleAt >= sampleIntervalMs) {
    const int sensorValue = analogRead(analogInPin);
    const int boundedValue = constrain(sensorValue, quietBaseline, sensorMaximum);
    const unsigned long activityHundredths =
      static_cast<unsigned long>(boundedValue - quietBaseline) *
      maximumActivityLevel * 100UL / (sensorMaximum - quietBaseline);

    latestSensorValue = sensorValue;
    latestActivityHundredths = activityHundredths;
    sensorSum += sensorValue;
    activityLevelSum += activityHundredths;
    sampleCount++;
    lastSampleAt = now;
  }

  if (now - lastSerialReportAt >= serialReportIntervalMs) {
    Serial.print("{\"type\":\"sample\",\"sensor_value\":");
    Serial.print(latestSensorValue);
    Serial.print(",\"activity_level\":");
    Serial.print(static_cast<float>(latestActivityHundredths) / 100.0F, 2);
    Serial.println("}");
    lastSerialReportAt = now;
  }

  if (now - windowStartAt >= averageWindowMs) {
    if (sampleCount > 0) {
      Serial.print("{\"type\":\"average\",\"window_start_ms\":");
      Serial.print(windowStartAt);
      Serial.print(",\"window_end_ms\":");
      Serial.print(now);
      Serial.print(",\"average_level\":");
      Serial.print(static_cast<float>(activityLevelSum) / sampleCount / 100.0F, 2);
      Serial.print(",\"average_sensor\":");
      Serial.print(static_cast<float>(sensorSum) / sampleCount, 2);
      Serial.print(",\"samples\":");
      Serial.print(sampleCount);
      Serial.println("}");
    }

    sensorSum = 0;
    activityLevelSum = 0;
    sampleCount = 0;
    windowStartAt = now;
  }
}
