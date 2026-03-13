let canvas = document.querySelector("#lienzo");
let ctx = canvas.getContext("2d");

//Contorno del cuadrado
ctx.lineWidth = 5;
ctx.strokeStyle = "rgb(255,0,255,1)";
ctx.rect(50, 50, 150, 100);
ctx.stroke();

/*Cuadrado*/
ctx.fillStyle = "blue";
//ctx.fillRect(x, y, x2, y2);
ctx.fillRect(50, 50, 150, 100);

//Círculo
ctx.beginPath();
//ctx.arc(x, y, radio, anguloInicial, anguloFinal);
ctx.arc(300, 300, 50, 0, 2 * Math.PI);
ctx.fillStyle = "green";
ctx.fill();

//contorno del círculo
ctx.lineWidth = 5;
ctx.strokeStyle = "red";
ctx.stroke();

//Línea
ctx.beginPath();
ctx.fillStyle = "blue";
//ctx.fillRect(x, y, x2, y2);
ctx.fillRect(100, 100, 650, 400);
// ctx.moveTo(x, y);
ctx.moveTo(0, 0);
ctx.lineTo(200, 200);
ctx.lineTo(400, 200);
ctx.lineTo(600, 400);
ctx.lineTo(800, 200);
ctx.lineTo(1000, 200);
ctx.lineTo(1000, 0);

ctx.lineWidth = 5;
ctx.strokeStyle = "yellow";
ctx.stroke();

ctx.fillStyle = "rgba(179, 0, 255, 0.5)";
ctx.fill();
