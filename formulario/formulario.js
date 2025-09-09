
document.addEventListener("DOMContentLoaded", function () {
    const formSection = document.getElementById('formSection');

    // Crear el formulario
    const formHTML = `
        <h2>Formulario de Contacto</h2>
        <form id="contactForm">
            <label for="name">Nombre:</label>
            <input type="text" id="name" name="name" required />
            <label for="email">Correo electrónico:</label>
            <input type="email" id="email" name="email" required />
            <label for="message">Mensaje:</label>
            <textarea id="message" name="message" required></textarea>
            <button type="submit">Enviar</button>
        </form>
        <p id="formMessage"></p>
    `;

    // Insertar el formulario en el DOM
    formSection.innerHTML = formHTML;
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        Swal.fire({
            icon: "success",
            title: "¡Información enviada!",
            text: "Te responderemos lo mas pronto posible.",
            confirmButtonText: "Aceptar"
        });
        this.reset();
    });
});

