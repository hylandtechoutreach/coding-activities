## START

**index.html**

```html
<html>
  <head>
    <link rel="stylesheet" href="style.css">
    <script src="lib.js"></script>
    <script src="script.js"></script>
  </head>
  <body>
    


    
  </body>
</html>
```

**script.js**

```js

```

## Zero: Getting Started

## One: Header, Paragraph, Container

## Two: 

## END

**index.html**

```html
<html>
  <head>
    <link rel="stylesheet" href="style.css">
    <script src="lib.js"></script>
    <script src="script.js"></script>
  </head>
  <body>

    <h1>CANDY CLICKER</h1>
    <button onclick="clickCandy()">Give Me Candy Please</button>
    <button onclick="autoCandy()">Auto-Click Please</button>
    <p id="stats"></p>
    <div id="container"></div>

  </body>
</html>
```

**script.js**

```js
let candyCount = 0;
let candyUrl = "https://github.com/hylandtechoutreach/coding-activities/blob/main/Assets/Candy/candy.gif?raw=true";

function clickCandy() {
  candyCount = candyCount + 1;
  updateCandyCount(candyCount, candyUrl);
}

function autoCandy() {
  setInterval(clickCandy, 1000);
}
```