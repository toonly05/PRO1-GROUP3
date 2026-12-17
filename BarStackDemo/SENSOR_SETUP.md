# Anslut sensorn till diagrammet



1. Anslut enheten till datorn med USB och ladda upp `SensorSketch.ino`.
   Sketchen läser av A0 var 250:e millisekund och skickar ett JSON-exempel varje
   sekund med hastigheten 115200 baud. Den skickar också ett färdigt medelvärde
   för varje 10-minutersperiod. Ställ in Arduino IDE Serial Monitor på 115200
   baud. Live-exemplet innehåller det råa värdet `sensor_value` och
   `activity_level`. Det färdiga medelvärdet `average_level` är ett
   aktivitetsvärde från sensorn, från 0 (tyst basnivå) till 70 (maximalt värde).
   Det är inte dB.
2. I Node-RED kopplar du en **Serial in**-nod (välj enhetens kopplade COM-port,
   115200 baud och text uppdelad vid radbrytning) till en **JSON**-nod och sedan
   en **Function**-nod. I Function-noden sparar du varje avläst sensormedelvärde:

   ```js
   const sample = msg.payload;
   if (!sample || sample.type !== "average") {
       return null;
   }

   const level = Number(sample && sample.average_level);

   if (!Number.isFinite(level) || level < 0 || level > 70) {
       node.warn("Ignorerar ogiltigt average_level");
       return null;
   }

   flow.set("latestSensor", {
       level: level,
       timestamp: new Date().toISOString()
   });
   return null;
   ```

3. Sketchen omvandlar ADC-avläsningar från den inställda tysta basnivån
   (`40`) till `sensorMaximum` (`1024` i den nuvarande sketchen). Ändra
   `quietBaseline` om sensorns avlästa värde i tyst miljö skiljer sig. Skalan
   visar relativ ljudaktivitet, inte ett kalibrerat ljudtryck. Stäng Arduino
   IDE Serial Monitor innan du startar Node-RED, eftersom båda programmen
   behöver egen åtkomst till COM-porten.
4. Lägg till en **HTTP In**-nod för `GET /api/measurements`, en **Function**-nod
   och en **HTTP Response**-nod. Använd denna kod i Function-noden:

   ```js
   const latest = flow.get("latestSensor");
   if (!latest) {
       msg.statusCode = 503;
       msg.payload = { error: "Inget sensormedelvärde har tagits emot ännu" };
       return msg;
   }

   msg.headers = { "Content-Type": "application/json" };
   msg.payload = {
       level: latest.level,
       timestamp: latest.timestamp
   };
   return msg;
   ```

   Ett lyckat svar ska vara JSON i detta format:

   ```json
   {
     "level": 52.4,
     "timestamp": "y-m-d T h:m:"
   }
   ```

   `level` är sketchens `average_level` (0–70). `timestamp` anger när Node-RED
   tog emot medelvärdet. Sketchen mäter tid i millisekunder sedan uppstart,
   inte kalenderdatum och klockslag.
5. Visa `index.html` via HTTP (öppna den inte som en `file://`-adress).
   Standardadressen i `function.js` är `./api/measurements`, så webbsidan och
   Node-RED-endpointen ska använda samma origin (webbadressens ursprung).
   Om de använder olika origin behöver du konfigurera CORS för API:et och ändra
   `sensorEndpoint` i `function.js`.

Diagrammet hämtar nya värden var tionde sekund. Tidsstämpeln används för att
uppdatera motsvarande tidsperiod (08:00–11:00, 11:00–14:00 eller 14:00–17:00).
Perioder utan sensorvärden fortsätter att visa exempelvärden från `data.json`;
statusen under diagrammet visar detta. Timdiagrammet visar också fortsatt
exempelvärden.

