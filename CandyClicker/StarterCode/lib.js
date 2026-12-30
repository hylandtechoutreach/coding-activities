function updateDisplay() {
  if (typeof candyCount === "undefined") {
    candyCount = 0;
  }

  if (typeof candyUrl === "undefined") {
    candyUrl = "https://github.com/hylandtechoutreach/coding-activities/blob/main/Assets/Candy/ImgNotFound.png?raw=true";
  }

  if (typeof candyCount === "undefined") {
    candyCount = 0;
  }

  const statsElement = document.querySelector("#stats");
  const candyContainer = document.querySelector("#container");
  statsElement.innerHTML = `you have ${candyCount} piece${candyCount === 1 ? "" : "s"} of candy`;

  let containerKidCount = candyContainer.querySelectorAll("img").length;

  while (containerKidCount < 10000 && containerKidCount < candyCount) {
    const newImg = document.createElement("img")
    newImg.src = candyUrl;
    newImg.onclick = clickCandy;
    candyContainer.appendChild(newImg);
    containerKidCount++;
  }
}
