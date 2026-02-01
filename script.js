const svg = document.getElementById("svgBox");
const colorPicker = document.getElementById("colorPicker");
const clearBtn = document.getElementById("clearBtn");

let isDrawing = false;
let polyline = null;

svg.addEventListener("mousedown", function (event) {
  isDrawing = true;

  polyline = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polyline"
  );

  polyline.setAttribute("fill", "none");
  polyline.setAttribute("stroke", colorPicker.value);
  polyline.setAttribute("stroke-width", "2");

  const startPoint = event.offsetX + "," + event.offsetY;
  polyline.setAttribute("points", startPoint);

  svg.appendChild(polyline);
});

svg.addEventListener("mousemove", function (event) {
  if (!isDrawing) return;

  const points = polyline.getAttribute("points");
  const newPoint = event.offsetX + "," + event.offsetY;

  polyline.setAttribute("points", points + " " + newPoint);
});

svg.addEventListener("mouseup", function () {
  isDrawing = false;
  polyline = null;
});

svg.addEventListener("mouseleave", function () {
  isDrawing = false;
  polyline = null;
});

clearBtn.addEventListener("click", function () {
  svg.innerHTML = "";
});