// ===============================
// CONFIGURACIÓN INICIAL
// ===============================

const canvas = document.getElementById("canvas2d");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 300;

// Controles
const tx = document.getElementById("tx");
const ty = document.getElementById("ty");
const scale = document.getElementById("scale");
const rotate = document.getElementById("rotate");

// Dibujar figura
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    // Mover al centro
    ctx.translate(canvas.width / 2, canvas.height / 2);

    // Aplicar transformaciones
    ctx.translate(parseInt(tx.value), parseInt(ty.value));
   // Escala
ctx.scale(scale.value, scale.value);

// Rotación
ctx.rotate(rotate.value * Math.PI / 180);

// Sesgado (transformación manual)
ctx.transform(
    1, parseFloat(shearY.value),
    parseFloat(shearX.value), 1,
    0, 0
);


    // Dibujar cuadrado
    ctx.fillStyle = "#00c6ff";
    ctx.fillRect(-50, -50, 50, 50);

    ctx.restore();
}

// Eventos

tx.addEventListener("input", draw);
ty.addEventListener("input", draw);
scale.addEventListener("input", draw);
rotate.addEventListener("input", draw);


const shearX = document.getElementById("shearX");
const shearY = document.getElementById("shearY");
// Inicial
draw();

