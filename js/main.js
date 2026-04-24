let parentDiv = document.querySelector("#container");
for (let i = 0; i < 16; i++) {
  for (let j = 0; j < 16; j++) {
    let div = document.createElement("div");
    parentDiv.appendChild(div);
    div.addEventListener("mouseover", (e) => {
      div.style.backgroundColor = "blue";
    });
  }
}