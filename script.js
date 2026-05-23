const button = document.getElementById("colorBtn");
const colorText = document.getElementById("colorCode");
const colorRed = document.getElementById("red");
const colorGreen = document.getElementById("green");
const colorBlue = document.getElementById("blue");

button.addEventListener("click", changeColor);

colorText.addEventListener("click", copyColor);

function changeColor(){
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);

  let color = "rgb(" + r + "," + g + "," + b + ")";

  document.body.style.backgroundColor = color;

  colorText.textContent = color;
  colorRed.textContent = "Red: " + r;
  colorGreen.textContent = "Green: " + g;
  colorBlue.textContent = "Blue: " + b;
};

function copyColor(){
  let text = colorText.textContent;

  navigator.clipboard.writeText(text);

  alert("Color Copied: " + text);
}