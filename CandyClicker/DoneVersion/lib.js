function updateCandyCount(candyCount, candyUrl) {
  const statsElement = document.querySelector("#stats");
  const candyContainer = document.querySelector("#container");
  statsElement.innerHTML = `you have ${candyCount} piece${candyCount === 1 ? "" : "s"} of candy`;
  let containerHtml = "";
  for (let i = 0; i < candyCount && i < 10000; i++) {
    containerHtml += `<img src="${candyUrl}">`;
  }

  if (candyCount >= 10000) {
    containerHtml += "...etc...";
  }

  candyContainer.innerHTML = containerHtml;
}
