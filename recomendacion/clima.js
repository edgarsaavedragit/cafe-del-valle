const API_KEY = "afc6a081bc4ec4b327eef4af38a150f9"; // Coloca tu clave aquí  de OPENWEATHER
const ciudad = "Lima,PE";   // declarar constantes con cosnt (valores que no cambian)

async function obtenerClima() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`; //PLANTILLA LITERAL
    const respuesta = await fetch(url); // Hace consulta en internet
    const datos = await respuesta.json(); //Convierte la respuesta en JSON

    console.log("Datos del clima:", datos);

    const temp = datos.main.temp;  //optiene la temperatura actual
    const condicion = datos.weather[0].description;   //obtiene la descripcion del clima

   
    // Aquí agrego la asignación del emoji según la condición
    let emoji = ""; // VARIABLE LET 
    if (condicion.includes("nubes")) {
      emoji = "☁️";
    } else if (condicion.includes("lluvia")) {
      emoji = "🌧️";
    } else if (condicion.includes("sol") || condicion.includes("claro")) {
      emoji = "☀️";
    } else if (condicion.includes("frío") || temp < 15) {
      emoji = "🥶";
    } else {
      emoji = "🌤️"; // emoji por defecto
    }

   
    mostrarRecomendacion(temp, condicion,emoji); //envia la temperatura,condicion y emoji
  } catch (error) {
    console.error("Error al obtener clima:", error);
  }
}

function mostrarRecomendacion(temp, condicion,emoji,) {
  let recomendacion = "";  //declarar variables con let (valores pueden cambiar)

  if (condicion.includes("lluvia")) {
    recomendacion = "Lleva paraguas y abrigo, parece que lloverá.";
  } else if (temp > 30) {
    recomendacion = "Hace mucho calor, te recomendamos un Cold Brew.";
  } else if (temp < 30 && temp> 20) {
    recomendacion = "Clima templado, te recomendamos un Café Cappuccino.";
  } else {
    recomendacion = "Está haciendo frío te recomendamos un Café Expresso";
  }
// Mostrar en consola
  console.log(`Temperatura: ${temp}°C`);
  console.log(`Condición: ${condicion} ${emoji}`);
  console.log(`Recomendación: ${recomendacion}`);

  
// Mostrar en la página
document.getElementById("temperatura").textContent =   //buscar el elemento y devolverlo
"Temperatura: " + temp.toFixed(1) + "°C";
document.getElementById("condicion").textContent =
"Condición: " + condicion +""+ emoji;
document.getElementById("recomendacion").textContent = recomendacion;
}
//Ejecutar
obtenerClima();

