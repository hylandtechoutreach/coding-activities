function updateCandyCount() {
  const statsElement = document.querySelector("#stats");
  const candyContainer = document.querySelector("#container");
  statsElement.innerHTML = `you have ${candyCount} piece${candyCount === 1 ? "" : "s"} of candy`;
  let containerHtml = "";
  for (let i = 0; i < candyCount; i++) {
    containerHtml += `<img src="${candyUrl}">`;
  }

  candyContainer.innerHTML = containerHtml;
}
