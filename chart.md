# Chart.md, veckans lärodomar och diagram presentation

## Chart och hur det funkar
 - Chart.js är ett JavaScript bibliotek format för grafisk formgivning. Denna formgivning sker på ett Canvas objekt vilket är en rityta inom Html.
 Exempel:
 ```html
 <canvas id="canvas" width="200" height="100"></canvas>

<script>
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "blue";
  ctx.fillRect(20, 20, 100, 50);
</script>
```
- `canvas id` Skapar rityan och anger dess storlek
```html
<canvas id="myChart"></canvas>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
  const canvas = document.getElementById("myChart");
  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Mon", "Tis", "Ons"],
      datasets: [{
        label: "Ljudnivå",
        data: [30, 55, 40],
        backgroundColor: "steelblue"
      }]
    }
  });
</script>
```
 - `src="https://cdn.jsdelivr.net/npm/chart.js"` Anropar Javascript biblioteket och gör det redo att användas.
 - Med `type: "bar"` anges vilken graf som ska användas.

## JSON 
 - JSON nyttjas ofta i och med att det jämfört med vissa html variabler så kan datan i ett JSON sparas och lagras på en dators hårddisk. Det gör då datan lätt att förflytta mellan enheter och omvandla till html object efter behov.



## Vidareutveckling

- Mätare som vissar den nuvarande ljudnivån
- Gå in i detalj I diagrammet för att även kunna se specifika tider
- Kunna se hur ljudnivån vart under en längre period

## GUI prototyp 
- vi har tagit hänsyn till återkopplingen
- förbättrad diagram
- tillgängligheten
- tydligare rekommendations linje 

# HTML och CSS

## HTML

HTML är det som bygger upp en webbsida. Det bestämmer vad som finns på sidan, till exempel rubriker, text, bilder och länkar. Man kan jämföra det med en människokropp: HTML är skelettet som håller ihop allt.

Man skriver HTML med taggar. De flesta taggar har en starttagg och en sluttagg, och innehållet hamnar mellan dem.

Koden skriver man i en fil som heter `index.html`.

Exempel:

```html
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <title>Min sida</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Hej!</h1>
    <p>Det här är min första webbsida.</p>
    <img src="bild.jpg" alt="En bild på en katt">
    <a href="https://www.mdu.se">Gå till MDU</a>
</body>
</html>
```

`<!DOCTYPE html>` står alltid först och talar om för webbläsaren att det är en HTML-sida. I VS Code kan man skriva `!` och trycka på Tab, så skapas grundkoden automatiskt.

- `<h1>` är en rubrik
- `<p>` är ett stycke text
- `<img>` visar en bild
- `<a>` är en länk

Allt som ska synas på sidan skriver man inuti `<body>`.

## CSS

CSS bestämmer hur sidan ser ut, alltså färger, typsnitt, storlekar och avstånd. om HTML är skelettet så är CSS huden och huden och musklerna, som ger kroppen form och utseende 

Koden skriver man i en fil som heter `style.css`, i samma mapp som `index.html`
Exempel:

```css
body {
    background-color: lightgray;
    font-family: Arial, sans-serif;
}

h1 {
    color: navy;
    text-align: center;
}

a {
    color: green;
}
```

- `body` gäller hela sidan
- `background-color` ändrar bakgrundsfärgen
- `font-family` ändrar typsnittet
- `color` ändrar textfärgen
- `text-align: center` centrerar texten

Med den här koden får sidan en ljusgrå bakgrund och typsnittet Arial. Rubriken blir mörkblå och hamnar i mitten, och länkarna blir gröna.
