document.addEventListener("DOMContentLoaded", function () {
    const formSection = document.getElementById('formSection');

    // Modo oscuro/claro
    const modeToggleButton = document.getElementById('modeToggle');
    let isDarkMode = false;

    // Verificar si el usuario ya tiene el modo oscuro activado
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        isDarkMode = true;
    }

    modeToggleButton.addEventListener('click', () => {
        if (isDarkMode) {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'false');
        } else {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        }
        isDarkMode = !isDarkMode;
    });

});