# din studiero 

Vi mäter ljudnivån på campus och visar när det är lugnast, så att studenter kan hitta en bra tid att plugga.

## Idé

- En ljudsensor kopplad till en mikroprocessor mäter ljudnivån under längre tid
- Datan visas i en webbapp
- Man kan se vilka tider och dagar det är lugnt

#### 1. Planering och informationsdesign
- Skapade repot och skrev README med idé, målgrupp och syfte
- Delade upp arbetet i GUI, System och Sensorer
- Användare: studenter på MDU som vill hitta en lugn tid att studera
- Anpassning till användaren: färgkodad ljudnivå, så att man ser direkt om det är lugnt
- Kunskap hos användaren, vilka tider och dagar som är lugna, så att man kan planera sin studietid

#### 2. Sensor och mikroprocessor
- Läser av sensorn varje sekund
- Räknar ut ett medelvärde över 10 minuter, så att enstaka ljud inte påverkar för mycket
- Skriver ut resultatet som JSON på seriell port
- (Ljudsensor, vilken modell ?)

**Mikroprocessor**

En liten dator som läser av sensorer och kör vårt program. Vi använde en ESP8266 på ett NodeMCU-kort, som har inbyggt wifi.

**Sensor**

Mäter något i omgivningen, här ljudnivån.

#### 3. MQTT och Node-RED
- Använde MQTT för att skicka datan vidare
- Använde Node-RED för att ta emot och bearbeta datan innan den visades
- (MQTT, vilken broker och vilket topic ?)

**MQTT**

Ett sätt för enheter att skicka meddelanden. En enhet publicerar data på ett topic via en broker.

**Node-RED**

Ett grafiskt verktyg där man kopplar ihop flöden för att ta emot, bearbeta och skicka vidare data.

#### 4. JSON och Chart.js
- Diagramdatan ligger i en JSON-fil
- Hämtar den med `fetch` och ritar ett stapeldiagram med Chart.js
- Staplarna är gröna under 50, orange under 65 och röda över det

**JSON**

Ett textformat för data som är lätt att spara och flytta mellan enheter.

**Chart.js**

Ett JavaScript-bibliotek som ritar diagram på ett canvas.

#### 5. HTML och CSS
- HTML bygger webbsidan: rubrik, dagväljare och diagram
- CSS ger sidan utseende: färger, den streckade linjen och markeringen av vald dag

**HTML**

Bygger sidans struktur.

**CSS**

Styr färger, typsnitt och layout.

## Material (BOM)

|  |
|---|
| Mikroprocessor: NodeMCU (ESP8266) |
| Ljudsensor (modell ?) |
| USB-kabel |
| Breadboard (kopplingsdäck) |
| Matlåda med hål i, för att skydda komponenterna |
| Kopplingskablar (jumper wires) som ger ström mellan kortet och sensorn |
