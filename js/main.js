let dimensionBtn = document.querySelector("#dimension-btn");
let dimensions = 0;
let heading = document.querySelector("h1");

dimensionBtn.addEventListener("click", (e) => {
  let size = prompt("Enter dimensions (1-100): ");
  if (size > 0 && size <= 100) {
    dimensions = size;
  } else if (size < 0 || size > 100) {
    alert("Enter a valid number.")
  }
  let parentDiv = document.querySelector("#container");
  parentDiv.textContent = "";
  for (let i = 0; i < dimensions; i++) {
    for (let j = 0; j < dimensions; j++) {
      let div = document.createElement("div");
      div.classList.add("grid-item")
      div.style.flexBasis = `calc(100% / ${dimensions})`;
      heading.remove();
      parentDiv.appendChild(div);
      div.addEventListener("mouseover", (e) => {
        div.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
      });
    }
  }
});