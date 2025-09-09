// Define la fecha y hora a la que queremos que llegue el contador
const fechaObjetivo = new Date(`2025-10-01T08:00:00`); 

// Función principal que calcula el tiempo restante y actualiza el contador en pantalla
function actualizarContador() {
    // Obtiene la fecha y hora actual cada vez que se ejecuta la función
    const ahora = new Date();              
    // Calcula la diferencia en milisegundos entre la fecha objetivo y la actual
    const diferencia = fechaObjetivo - ahora; 

    // Si ya llegamos a la fecha objetivo o la pasamos
    if (diferencia <= 0) {
        // Muestra un mensaje final en el HTML
        document.getElementById('contador').innerHTML = "<h2>¡Hoy capuchinos gratis para todos!</h2>";//linea 143
        // Detiene el temporizador para que no siga ejecutando la función
        clearInterval(intervalo);          
        return;                            
    }

    // Convierte la diferencia en días, horas, minutos y segundos
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24)); 
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24); 
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);    
    const segundos = Math.floor((diferencia / 1000) % 60);          

    // Actualiza el contenido del HTML con los valores calculados
    document.getElementById('dias-num').textContent = dias; //linea 145
    document.getElementById('horas-num').textContent = horas;  //linea 149  
    document.getElementById('minutos-num').textContent = minutos; //linea 153
    document.getElementById('segundos-num').textContent = segundos; //linea 157
}

//Llama a la función
actualizarContador()

// Crea un temporizador que llama a la función cada segundo para actualizar el contador en vivo
const intervalo = setInterval(actualizarContador, 1000); 
