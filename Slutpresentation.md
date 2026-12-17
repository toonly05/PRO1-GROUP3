# Din Studietrivsel

Vi mäter ljudaktivitet på campus och visar när det är lugnast, så att studenter kan hitta en bra tid att plugga.

## Idé

- En ljudsensor kopplad till en mikroprocessor mäter ljudaktiviteten i ett område
- Datan visas i en webbapp
- Man kan se vilka tider och dagar det är lugnt

#### 1. Planering och informationsdesign
- Skapade repot och skrev README med idé, målgrupp och syfte
- Delade upp arbetet i GUI, System och Sensorer
- Användare: studenter på MDU som vill hitta en lugn tid att studera
- Anpassning till användaren: färgkodad ljudaktivitet, så att man ser direkt om det är lugnt
- Kunskap hos användaren, vilka tider och dagar som är lugna, så att man kan planera sin studietid

#### 2. Sensor och mikroprocessor
- Läser av sensorn var 250:e millisekund
- Räknar ut ett medelvärde under 10 minuter
- Skickar medelvärdet som JSON via USB

Exempel på en avläsning:

```json
{
  "type": "sample",
  "sensor_value": 487,
  "activity_level": 31.79
}
```

Efter 10 minuter skickas ett medelvärde:

```json
{
  "type": "average",
  "window_start_ms": 0,
  "window_end_ms": 600000,
  "average_level": 14.22,
  "average_sensor": 240.0,
  "samples": 2400
}
```

**Mikroprocessor**

En liten dator som läser av sensorer och kör vårt program. Vi använde en ESP8266 på ett NodeMCU-kort, som har inbyggt wifi.

**Sensor**

-DIYables

<img width="312" height="134" alt="Skärmbild 2026-12-17 095628" src="https://github.com/user-attachments/assets/5bcb09fd-81fd-4cd1-b48b-bba30dffa8e2" />


Mäter något i omgivningen, här ljudnivån.


#### 3. Node-RED
- Node-RED tar emot mätvärden från ESP8266 via USB
- Node-RED skickar mätvärdena vidare till webbappen

**Node-RED**

Ett grafiskt verktyg där man kopplar ihop flöden för att ta emot och skicka vidare data.

Node-RED kopplar ihop den seriella datan och HTTP API:et:

```text
Serial in → JSON → Function (spara medelvärde)

HTTP In → Function (hämta senaste) → HTTP Response
```

Exempel på kod i Function-noden:

```js
const sample = msg.payload;
if (!sample || sample.type !== "average") return null;

const level = Number(sample.average_level);
if (!Number.isFinite(level) || level < 0 || level > 70) return null;

flow.set("latestSensor", {
    level: level,
    timestamp: new Date().toISOString()
});
return null;
```

HTTP API:et skickar till webbappen:

```json
{
  "level": 14.22,
  "timestamp": "2026-12-17T09:10:00.000Z"
}
```

#### 4. JSON och Chart.js
- Webbsidan visar exempeldata tills sensorn skickar mätvärden
- Hämtar mätvärden från Node-RED och uppdaterar stapeldiagrammet
- Gröna staplar visar god studiero, orange medel studiero och röda anser inte god studiero
- Läs mer om anslutningen i [SENSOR_SETUP.md](./BarStackDemo/SENSOR_SETUP.md)

**JSON**

Ett textformat för data som är lätt att spara och flytta mellan enheter.
Kan omvandlas till javascript object

**Chart.js**

Ett JavaScript-bibliotek som ritar diagram på ett canvas.

#### 5. HTML och CSS

HTML och CSS är två grundläggande språk som används för att bygga och utforma webbsidor. De arbetar tillsammans men har olika uppgifter.

**HTML – sidans struktur**

- HTML (HyperText Markup Language) används för att bygga upp innehållet och strukturen på en webbsida.

- Man kan se HTML som sidans grund. Det bestämmer vilka delar som ska finnas på sidan.

I vår webbsida används HTML för att skapa:
- Rubriker och text
- Dagväljaren där användaren kan välja en dag
- Platsen där diagrammet visas

**CSS – sidans utseende**

- CSS (Cascading Style Sheets) används för att bestämma hur webbsidan ska se ut. Det gör sidan mer lättläst och visuellt tilltalande.

CSS styr exempelvis:
- Färger och bakgrund
- Typsnitt och textstorlekar
- Storlek och placering av olika element
- Markeringen som visar vilken dag som är vald

**Hur HTML och CSS samarbetar**

- HTML skapar innehållet och strukturen
- CSS bestämmer hur innehållet presenteras för användaren.

**HTML och CSS kan enkelt bli sammanfatta på detta viss:**
- **HTML:** Bestämmer vad som finns på sidan.
- **CSS:** Bestämmer hur sidan ser ut.
## Material (BOM)

|  |
|---|
| Mikroprocessor: NodeMCU (ESP8266) |
| [Ljudsensor](https://diyables.io/products/sound-sensor-sound-detector) |
| USB-kabel |
| Breadboard (kopplingsdäck) |
| Matlåda med hål i, för att skydda komponenterna, Clas Ohlson |
| Kopplingskablar (jumper wires) som ger ström mellan kortet och sensorn |
