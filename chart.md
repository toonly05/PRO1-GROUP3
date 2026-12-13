# Chart.md, veckans lärodomar och diagram presentation

## Chart och hur det funkar
    - Grafer på webb kan skapas med ett js bibliotek från chart.js
    - En smidig och lättanvändlig lösning för visuella informationslösningar
    - Visas genom en canvas yta 


## Exempel graf relaterat till vårat projekt:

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

CSS bestämmer hur sidan ser ut, alltså färger, typsnitt, storlekar och avstånd. om HTML är skelettet så är CSS huden och huden och musklerna, som ger kroppen form och utsende 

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
