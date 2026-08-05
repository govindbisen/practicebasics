const root = document.getElementById("root");
root.innerText = "Hey";

const clickButton = document.createElement("button");
clickButton.innerText = "click here ++";
root.appendChild(clickButton);

let valueCounter = 0;
const para = document.createElement("p");
para.innerText = valueCounter;
root.appendChild(para);

clickButton.addEventListener("click", () => {
  valueCounter = valueCounter + 1;
  para.innerText = valueCounter;
});
