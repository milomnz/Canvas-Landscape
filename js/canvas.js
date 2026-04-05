let canvas = document.querySelector("#lienzo");
let ctx = canvas.getContext("2d");
let alfa = 1;

function dibujarEscena(rotacionSol) {
//CIELO
let gradient = ctx.createLinearGradient(0, 0, 0, 500);
gradient.addColorStop(0, "rgba(0, 0, 255, " + alfa + ")");
gradient.addColorStop(1, "white");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 1000, 500);

//OCEANO
let gradient2 = ctx.createLinearGradient(0, 400, 0, 500);
gradient2.addColorStop(0, "rgba(0, 180, 255, " + alfa + ")");
gradient2.addColorStop(1, "white");
ctx.fillStyle = gradient2;
ctx.fillRect(0, 400, 1000, 100);

//SOL
const solX = 500;
const solY = 95;
const radioSol = 38;
const rayos = 10;
const radioInicioRayo = 50;
const largoRayo = 14;
const aperturaRayo = 0.16;

ctx.fillStyle = "rgba(255, 220, 30, " + alfa + ")";
for (let i = 0; i < rayos; i++) {
    const angulo = (i * Math.PI * 2) / rayos + rotacionSol;
    const anguloIzq = angulo - aperturaRayo;
    const anguloDer = angulo + aperturaRayo;

    const p1x = solX + Math.cos(anguloIzq) * radioInicioRayo;
    const p1y = solY + Math.sin(anguloIzq) * radioInicioRayo;
    const p2x = solX + Math.cos(anguloDer) * radioInicioRayo;
    const p2y = solY + Math.sin(anguloDer) * radioInicioRayo;
    const p3x = solX + Math.cos(angulo) * (radioInicioRayo + largoRayo);
    const p3y = solY + Math.sin(angulo) * (radioInicioRayo + largoRayo);

    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p3x, p3y);
    ctx.lineTo(p2x, p2y);
    ctx.closePath();
    ctx.fill();
}

ctx.beginPath();
ctx.fillStyle = "rgba(255, 230, 50, " + alfa + ")";
ctx.arc(solX, solY, radioSol, 0, 2 * Math.PI);
ctx.fill();

//MONTAÑA
ctx.beginPath();
ctx.fillStyle = "rgba(157, 0, 255, " + alfa + ")";
ctx.moveTo(0, 400);
ctx.lineTo(200, 100);
ctx.lineTo(400, 400);
ctx.fill();

//MONTAÑA 2
ctx.beginPath();
ctx.fillStyle = "rgba(50, 0, 255, " + alfa + ")";
ctx.moveTo(200, 400);
ctx.lineTo(400, 100);
ctx.lineTo(600, 400);
ctx.fill();

//MONTAÑA 4
ctx.beginPath();
ctx.fillStyle = "rgba(50, 0, 255, " + alfa + ")";
ctx.moveTo(600, 400);
ctx.lineTo(800, 100);
ctx.lineTo(1000, 400);
ctx.fill();

//MONTAÑA 3
ctx.beginPath();
ctx.fillStyle = "rgba(157, 0, 255, " + alfa + ")";
ctx.moveTo(400, 400);
ctx.lineTo(600, 100);
ctx.lineTo(800, 400);
ctx.fill();

//NIEVE MONTAÑA 1
ctx.beginPath();
ctx.fillStyle = "rgba(255, 255, 255, " + alfa + ")";
ctx.moveTo(133, 200);
ctx.lineTo(200, 100);
ctx.lineTo(200, 300);
ctx.fill();

//NIEVE MONTAÑA 1
ctx.beginPath();
ctx.fillStyle = "rgba(215, 215, 255, " + alfa + ")";
ctx.moveTo(200, 300);
ctx.lineTo(200, 100);
ctx.lineTo(267, 200);
ctx.fill();

//NIEVE MONTAÑA 2
ctx.beginPath();
ctx.fillStyle = "rgba(255, 255, 255, " + alfa + ")";
ctx.moveTo(333, 200);
ctx.lineTo(400, 100);
ctx.lineTo(400, 300);
ctx.fill();

//NIEVE MONTAÑA 2
ctx.beginPath();
ctx.fillStyle = "rgba(215, 215, 255, " + alfa + ")";
ctx.moveTo(400, 300);
ctx.lineTo(400, 100);
ctx.lineTo(467, 200);
ctx.fill();

//NIEVE MONTAÑA 3
ctx.beginPath();
ctx.fillStyle = "rgba(255, 255, 255, " + alfa + ")";
ctx.moveTo(533, 200);
ctx.lineTo(600, 100);
ctx.lineTo(600, 300);
ctx.fill();

//NIEVE MONTAÑA 3
ctx.beginPath();
ctx.fillStyle = "rgba(215, 215, 255, " + alfa + ")";
ctx.moveTo(600, 300);
ctx.lineTo(600, 100);
ctx.lineTo(667, 200);
ctx.fill();

//NIEVE MONTAÑA 4
ctx.beginPath();
ctx.fillStyle = "rgba(255, 255, 255, " + alfa + ")";
ctx.moveTo(733, 200);
ctx.lineTo(800, 100);
ctx.lineTo(800, 300);
ctx.fill();

//NIEVE MONTAÑA 4
ctx.beginPath();
ctx.fillStyle = "rgba(215, 215, 255, " + alfa + ")";
ctx.moveTo(800, 300);
ctx.lineTo(800, 100);
ctx.lineTo(867, 200);
ctx.fill();

//MONTE 1
ctx.beginPath();
ctx.fillStyle = "rgba(10, 0, 150, " + alfa + ")";
ctx.moveTo(0, 400);
ctx.lineTo(200, 300);
ctx.lineTo(200, 450);
ctx.fill();

//MONTE 1
ctx.beginPath();
ctx.fillStyle = "rgba(10, 0, 100, " + alfa + ")";
ctx.moveTo(200, 450);
ctx.lineTo(200, 300);
ctx.lineTo(400, 400);
ctx.fill();

//MONTE 2
ctx.beginPath();
ctx.fillStyle = "rgba(10, 0, 150, " + alfa + ")";
ctx.moveTo(600, 400);
ctx.lineTo(800, 300);
ctx.lineTo(800, 450);
ctx.fill();

//MONTE 2
ctx.beginPath();
ctx.fillStyle = "rgba(10, 0, 100, " + alfa + ")";
ctx.moveTo(800, 450);
ctx.lineTo(800, 300);
ctx.lineTo(1000, 400);
ctx.fill();

//ARBOL 1
ctx.fillStyle = "rgba(100, 0, 20, " + alfa + ")";
ctx.fillRect(100, 200, 20, 150);

ctx.beginPath();
ctx.fillStyle = "rgba(0, 140, 25, " + alfa + ")";
ctx.arc(140, 180, 40, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "rgba(0, 110, 25, " + alfa + ")";
ctx.arc(80, 190, 30, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "rgba(0, 80, 25, " + alfa + ")";
ctx.arc(110, 200, 50, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "rgba(0, 50, 25, " + alfa + ")";
ctx.arc(120, 230, 30, 0, 2 * Math.PI);
ctx.fill();

//ARBOL 2
ctx.fillStyle = "rgba(100, 0, 20, " + alfa + ")";
ctx.fillRect(900, 200, 20, 150);

ctx.beginPath();
ctx.fillStyle = "rgba(0, 50, 25, " + alfa + ")";
ctx.moveTo(850, 300);
ctx.lineTo(910, 200);
ctx.lineTo(970, 300);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "rgba(0, 80, 25, " + alfa + ")";
ctx.moveTo(850, 250);
ctx.lineTo(910, 150);
ctx.lineTo(970, 250);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "rgba(0, 110, 25, " + alfa + ")";
ctx.moveTo(850, 200);
ctx.lineTo(910, 100);
ctx.lineTo(970, 200);
ctx.fill();

//CASA EN LA MONTAÑA
ctx.beginPath();
ctx.fillStyle = "rgba(255, 220, 220, " + alfa + ")";
ctx.fillRect(805, 313, 45, 48);

//TECHO CASA
ctx.beginPath();
ctx.fillStyle = "rgba(210, 50, 50, " + alfa + ")";
ctx.moveTo(795, 313);
ctx.lineTo(827, 280);
ctx.lineTo(860, 313);
ctx.fill();

//PUERTA
ctx.beginPath();
ctx.fillStyle = "rgba(110, 50, 10, " + alfa + ")";
ctx.fillRect(830, 330, 12, 30);

//VENTANA
ctx.beginPath();
ctx.fillStyle = "rgba(100, 220, 255, " + alfa + ")";
ctx.fillRect(810, 329, 12, 12);

//TIERRA 1
ctx.beginPath();
ctx.fillStyle = "rgba(0, 180, 10, " + alfa + ")";
ctx.arc(0, 500, 250, 3.15, 2 * Math.PI);
ctx.fill();

//Lineas curvas
ctx.beginPath();
ctx.fillStyle = "rgba(0, 100, 10, " + alfa + ")";
ctx.moveTo(0, 500);
ctx.bezierCurveTo(0, 470, 50, 470, 50, 500);
ctx.bezierCurveTo(50, 470, 100, 470, 100, 500);
ctx.bezierCurveTo(100, 470, 150, 470, 150, 500);
ctx.bezierCurveTo(150, 470, 200, 470, 200, 500);
ctx.bezierCurveTo(200, 470, 250, 470, 250, 500);
ctx.fill();

//TIERRA 2
ctx.beginPath();
ctx.fillStyle = "rgba(0, 120, 10, " + alfa + ")";
ctx.arc(900, 600, 250, 3.15, 2 * Math.PI);
ctx.fill();
}

let anguloSol = 0;
const velocidadRotacionSol = 0.005;

function animar() {
    anguloSol += velocidadRotacionSol;
    dibujarEscena(anguloSol);
    requestAnimationFrame(animar);
}

animar();
