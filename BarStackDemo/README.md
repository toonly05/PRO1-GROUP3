## Återskapa projektet

Projektet består av två delar: en fysisk del som mäter ljudaktivitet och en digital del som visar informationen i en webbapp.

### Hur systemet är uppbyggt

    Ljud i omgivningen
           |
           V
       Ljudsensor
        DIYables
           |
           V
     Mikroprocessor
    NodeMCU (ESP8266)
           |
           | USB
           V
        Node-RED
           |
           V
        HTTP API
           |
           V
         Webbapp
       HTML, CSS, JS
           |
           V
    Diagram och statistik

### Material och programvara

**Hårdvara:**

- NodeMCU med ESP8266.
- Ljudsensor från [DIYables – Sound Sensor / Sound Detector](https://diyables.io/products/sound-sensor-sound-detector).
- USB-kabel.
- Breadboard (kopplingsdäck).
- Kopplingskablar.
- Matlåda från Clas Ohlson som skydd för komponenterna.

**Programvara och tekniker:**

- Arduino IDE för att programmera mikroprocessorn.
- Node-RED för att ta emot och skicka vidare data.
- HTML och CSS för att bygga och utforma webbsidan.
- JavaScript för webbappens funktioner.
- JSON för att skicka och hantera data.
- Chart.js för att skapa diagrammen.

### Mikroprocessor och sensor

Vi använder en ljudsensor från DIYables som är kopplad till en NodeMCU med ESP8266. Mikroprocessorn läser av sensorn var 250:e millisekund och räknar ut ett medelvärde under tio minuter.

Programmet skickar livedata som JSON varje sekund och ett färdigt medelvärde efter varje tiominutersperiod.

Exempel på ett medelvärde:

    {
      "type": "average",
      "window_start_ms": 0,
      "window_end_ms": 600000,
      "average_level": 14.22,
      "average_sensor": 240.0,
      "samples": 2400
    }

Datan skickas till datorn via USB med en överföringshastighet på 115200 baud.

### Node-RED och datahantering

Node-RED tar emot mätvärdena från mikroprocessorn. Med hjälp av olika noder kan datan sorteras och skickas vidare till webbappen.

En Function-nod kontrollerar att meddelandet innehåller ett färdigt medelvärde och sparar det senaste värdet.

Exempel på kod från Function-noden:

    const sample = msg.payload;

    if (!sample || sample.type !== "average") {
        return null;
    }

    const level = Number(sample.average_level);

    if (!Number.isFinite(level) || level < 0 || level > 70) {
        return null;
    }

    flow.set("latestSensor", {
        level: level,
        timestamp: new Date().toISOString()
    });

    return null;

Node-RED har också ett HTTP API med adressen `/api/measurements`. Webbappen använder den för att hämta det senaste medelvärdet.

### Webbapplikation och diagram

Webbappen är byggd med HTML, CSS och JavaScript. HTML skapar sidans innehåll, CSS bestämmer hur sidan ser ut och JavaScript hanterar funktionerna och datan.

**HTML – sidans struktur**

HTML används för att skapa innehållet på webbsidan, exempelvis rubriker och platsen där diagrammet visas.

Exempel:

    <h1>Din Studietrivsel På MDU</h1>
    <canvas id="myChart"></canvas>

**CSS – sidans utseende**

CSS används för att bestämma färger, storlekar och placering av olika delar på webbsidan.

Exempel:

    .card {
        background: white;
        border-radius: 16px;
        padding: 20px;
    }

Chart.js används för att visa ljudaktiviteten i stapeldiagram. Webbappen hämtar grunddata från `data.json` och kontrollerar var tionde sekund om det finns nya mätvärden från Node-RED.

Diagrammet använder tre färger för att göra informationen enkel att förstå:

- **Grönt:** Låg ljudaktivitet.
- **Orange:** Medelhög ljudaktivitet.
- **Rött:** Hög ljudaktivitet.

Användaren kan även välja veckodag och klicka på en stapel för att se ett mer detaljerat timdiagram.
