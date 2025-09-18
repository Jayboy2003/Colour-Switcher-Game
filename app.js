const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
const fonts = [
  "Georgia",
  "Courier New",
  "Arial",
  "Verdana",
  "Times New Roman",
  "Courier",
  "serif",
  "sans-serif",
];
function changeBackground() {
  let randomColor = colors[Math.floor(Math.random() * colors.length)];

  document.body.style.backgroundColor = randomColor;
  document.getElementById("currentColor").innerHTML =
    "Current Color: " + randomColor;
}

function resetBackground() {
  document.body.style.backgroundColor = "white";
  document.getElementById("currentColor").innerHTML = "Color Switcher Game";
}

function changeHeading() {
  let randomColor = colors[Math.floor(Math.random() * colors.length)];

  document.getElementById("currentColor").style.color = randomColor;
}

function changeFont() {
  let randomFont = fonts[Math.floor(Math.random() * fonts.length)];

  // Use fontFamily to change the font family of the element
  document.getElementById("currentColor").style.fontFamily = randomFont;
}
