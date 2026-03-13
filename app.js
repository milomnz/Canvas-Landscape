let contenedor = document.querySelector("#contenedor");
let ampliarLienzo = document.querySelector("#lienzo");
let btnAmpliar = document.querySelector("#btnAmpliar");

function ampliar() {
  contenedor.style.width = "100%";
  contenedor.style.height = "100vh";
  contenedor.style.margin = "0";

  ampliarLienzo.style.width = "100%";
  ampliarLienzo.style.height = "100%";
  ampliarLienzo.style.backgroundSize = "cover";
  ampliarLienzo.style.backgroundRepeat = "no-repeat";

  btnAmpliar.innerHTML = "Reducir Canvas";
  btnAmpliar.style.position = "fixed";
  btnAmpliar.style.top = "10px";
  btnAmpliar.style.left = "10px";
  btnAmpliar.style.zIndex = "1";

  btnAmpliar.setAttribute("onclick", "reducir()");
}

function reducir() {
  contenedor.style.width = "1000px";
  contenedor.style.height = "500px";
  contenedor.style.margin = "5vh auto";

  ampliarLienzo.style.width = "100%";
  ampliarLienzo.style.height = "100%";
  ampliarLienzo.style.backgroundSize = "cover";
  ampliarLienzo.style.backgroundRepeat = "no-repeat";

  btnAmpliar.innerHTML = "Ampliar Canvas";
  btnAmpliar.style.position = "fixed";
  btnAmpliar.style.top = "0px";
  btnAmpliar.style.left = "0px";
  btnAmpliar.style.zIndex = "0";

  btnAmpliar.setAttribute("onclick", "ampliar()");
}

// Hacer rectángulo con relleno
ctx.fillStyle = "blue";
ctx.fillRect(10, 10, 150, 100);

// Hacer rectángulo sin relleno
ctx.strokeRect = "red";
ctx.strokeRect(200, 10, 150, 100);

// Hacer línea
ctx.beginPath();
ctx.moveTo(50, 200);
ctx.lineTo(300, 200);
ctx.strokeStyle = "green";
ctx.stroke();

// Hacer círculo
ctx.beginPath();
ctx.arc(500, 300, 50, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();

// Hacer texto
ctx.font = "30px Arial";
ctx.fillStyle = "purple";
ctx.fillText("Hola Canvas", 400, 50);
