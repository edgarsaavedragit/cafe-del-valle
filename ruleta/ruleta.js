const canvas = document.getElementById("canvasRuleta");
const ctx = canvas.getContext("2d");
const btnGirar = document.getElementById("btnGirar");
const mensaje = document.getElementById("mensaje-bono");

const premios = ["10% descuento", "Café gratis", "2x1 en muffins", "Nada 😢", "Envío gratis"];
const colores = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"];

let anguloInicio = 0;
let girando = false;
let velocidad = 0;
let intentos = 0;
const maxIntentos = 3;

document.querySelector(".tarjeta-regalo").addEventListener("click", abrirRuleta);

function abrirRuleta() {
  document.getElementById("modal-ruleta").style.display = "flex";
  mensaje.textContent = "";
  intentos = 0;
  dibujarRuleta();
}

function cerrarRuleta() {
  document.getElementById("modal-ruleta").style.display = "none";
  intentos = 0;
}

function dibujarRuleta() {
  const numPremios = premios.length;
  const anguloPorPremio = (2 * Math.PI) / numPremios;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < numPremios; i++) {
    const angulo = anguloInicio + i * anguloPorPremio;

    // Sector
    ctx.beginPath();
    ctx.fillStyle = colores[i];
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 150, angulo, angulo + anguloPorPremio);
    ctx.lineTo(150, 150);
    ctx.fill();

    // Texto
    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(angulo + anguloPorPremio / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = "16px Arial";
    ctx.fillText(premios[i], 140, 10);
    ctx.restore();
  }
}

function animarRuleta() {
  if (!girando) return;

  anguloInicio += velocidad;
  velocidad *= 0.98;

  if (velocidad < 0.002) {
    girando = false;
    mostrarPremio();
    return;
  }

  dibujarRuleta();
  requestAnimationFrame(animarRuleta);
}

function mostrarPremio() {
  const numPremios = premios.length;
  const anguloPorPremio = (2 * Math.PI) / numPremios;
  const anguloActual = anguloInicio % (2 * Math.PI);
  const indice = Math.floor(numPremios - (anguloActual / anguloPorPremio)) % numPremios;

  mensaje.textContent = `🎁 Premio: ${premios[indice]}`;

  if (intentos >= maxIntentos) {
    btnGirar.disabled = true;
    btnGirar.style.opacity = "0.5";
    mensaje.textContent += " (Ya usaste tus 3 intentos)";
  }
}

btnGirar.addEventListener("click", () => {
  if (girando || intentos >= maxIntentos) return;

  intentos++;
  velocidad = Math.random() * 0.3 + 0.25;
  girando = true;
  mensaje.textContent = "";
  animarRuleta();
});

dibujarRuleta(); 