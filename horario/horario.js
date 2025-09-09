function actualizarHorario() {
    const horarioEl = document.getElementById("horario-atencion");
    const ahora = new Date();
    const hora = ahora.getHours();
    const minuto = ahora.getMinutes();

    const horaApertura = 8;
    const horaCierre = 20;

    if (hora >= horaApertura && hora < horaCierre) {
        horarioEl.innerHTML = `Abierto (${horaApertura}:00 - ${horaCierre}:00) <br> Bienvenido, disfruta tu café ☕🥐`;
        horarioEl.style.color = "green";
    } else {
        horarioEl.innerHTML = `Cerrado (${horaApertura}:00 - ${horaCierre}:00) <br> Volvemos mañana a las ${horaApertura}:00 am 😴`;
        horarioEl.style.color = "red";
    }
}

// Ejecutar al cargar la página
actualizarHorario();

// Actualizar cada minuto
setInterval(actualizarHorario, 60000);
