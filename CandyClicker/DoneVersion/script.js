let candyCount = 0;
let candyUrl = "https://github.com/hylandtechoutreach/coding-activities/blob/main/Assets/Candy/candy.gif?raw=true";

function clickCandy() {
  candyCount = candyCount + 1;
  updateCandyCount(candyCount, candyUrl);
}

function autoCandy() {
  setInterval(clickCandy, 1000);
}
