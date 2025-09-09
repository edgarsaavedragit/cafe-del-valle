// Seleccionar los elementos HTML.
let botonElem = document.getElementById('boton-cambiar-frase'); //linea 477
let fraseElem = document.getElementById('frase'); //linea 476

// Para generar indices aleatorios.
function generarEnteroAleatorio(minimo, maximo) {

  // Incluye el minimo pero no el maximo.
  return Math.floor(Math.random() * (maximo - minimo) + minimo);
}

// Seleccionar una frase aleatoria.
function cambiarFrase() {
  let indiceAleatorio = generarEnteroAleatorio(0, frases.length);
  fraseElem.innerText = `${frases[indiceAleatorio].texto} ?`;
}

cambiarFrase();

// Para cambiar la frase al hacer click en el boton.
botonElem.addEventListener('click', cambiarFrase);
