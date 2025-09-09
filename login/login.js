/*Creación de cuenta usuario*/ 
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modalRegistro");
  const cerrarModal = document.getElementById("cerrarRegistro");
  const linkLogin = document.getElementById("linkLogin");
  const cambiarFormulario = document.getElementById("cambiarFormulario");
  const formRegistro = document.getElementById("formRegistro");
  const formLogin = document.getElementById("formLogin");

  const iconoUsuario = document.querySelector(".fa-user");
  const userContainer =
    document.querySelector(".user-info") ||
    document.querySelector(".container-user") ||
    document.querySelector("header");

  function abrirModal() {
    if (modal) modal.style.display = "block";
  }

  function cerrarModalFn() {
    if (modal) modal.style.display = "none";
  }

  function mostrarSaludo(nombre) {
    if (!userContainer) return;

    ocultarSaludo();

    if (iconoUsuario) iconoUsuario.style.display = "none";

    const span = document.createElement("span");
    span.id = "saludoUsuario";
    span.textContent = `Hola, ${nombre}`;
    span.style.marginLeft = "0.8rem";
    span.style.fontWeight = "600";
    span.style.color = "var(--dark-color)";

    const btn = document.createElement("button");
    btn.id = "logout-btn";
    btn.textContent = "Cerrar sesión";
    btn.style.marginLeft = "0.6rem";
    btn.className = "btn-primary";

    userContainer.appendChild(span);
    userContainer.appendChild(btn);
  }

  function ocultarSaludo() {
    if (!userContainer) return;
    const prevSaludo = userContainer.querySelector("#saludoUsuario");
    const prevLogout = userContainer.querySelector("#logout-btn");
    if (prevSaludo) prevSaludo.remove();
    if (prevLogout) prevLogout.remove();
    if (iconoUsuario) iconoUsuario.style.display = "inline-block";
  }

  function mostrarFormulario(tipo) {
    if (tipo === "login") {
      formRegistro.style.display = "none";
      formLogin.style.display = "block";
      cambiarFormulario.innerHTML = '¿No tienes cuenta? <a href="#" id="linkRegistro">Regístrate</a>';
    } else {
      formRegistro.style.display = "block";
      formLogin.style.display = "none";
      cambiarFormulario.innerHTML = '¿Ya tienes cuenta? <a href="#" id="linkLogin">Inicia sesión</a>';
    }
    asignarListenersCambio();
  }

  function asignarListenersCambio() {
    const nuevoLinkLogin = document.getElementById("linkLogin");
    const nuevoLinkRegistro = document.getElementById("linkRegistro");

    if (nuevoLinkLogin) {
      nuevoLinkLogin.addEventListener("click", (e) => {
        e.preventDefault();
        mostrarFormulario("login");
      });
    }
    if (nuevoLinkRegistro) {
      nuevoLinkRegistro.addEventListener("click", (e) => {
        e.preventDefault();
        mostrarFormulario("registro");
      });
    }
  }

  if (linkLogin) {
    linkLogin.addEventListener("click", (e) => {
      e.preventDefault();
      mostrarFormulario("login");
    });
  }

  if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const clave = document.getElementById("clave").value;

      if (!nombre || !correo || !clave) {
        alert("Por favor completa todos los campos.");
        return;
      }

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const yaExiste = usuarios.some(u => u.correo === correo);
      if (yaExiste) {
        alert("Este correo ya está registrado.");
        return;
      }

      usuarios.push({ nombre, correo, clave });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      localStorage.setItem("usuarioActivo", JSON.stringify({ nombre, correo }));

      mostrarSaludo(nombre);
      cerrarModalFn();
    });
  }

  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const correoLogin = document.getElementById("correoLogin").value.trim();
      const claveLogin = document.getElementById("claveLogin").value;

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const usuario = usuarios.find(u => u.correo === correoLogin && u.clave === claveLogin);

      if (usuario) {
        localStorage.setItem("usuarioActivo", JSON.stringify({ nombre: usuario.nombre, correo: usuario.correo }));
        mostrarSaludo(usuario.nombre);
        cerrarModalFn();
      } else {
        alert("Correo o contraseña incorrectos.");
      }
    });
  }

  if (userContainer) {
    userContainer.addEventListener("click", (e) => {
      if (e.target.id === "logout-btn") {
        localStorage.removeItem("usuarioActivo");
        ocultarSaludo();
        cerrarModalFn();
      }
      if (e.target.classList.contains("fa-user") || e.target.id === "user-icon-click") {
        const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
        if (!usuarioActivo) abrirModal();
      }
    });
  }

  if (iconoUsuario) {
    iconoUsuario.addEventListener("click", () => {
      const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
      if (!usuarioActivo) abrirModal();
    });
  }

  if (cerrarModal) cerrarModal.addEventListener("click", cerrarModalFn);
  window.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModalFn();
  });

  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (usuarioActivo && usuarioActivo.nombre) {
    mostrarSaludo(usuarioActivo.nombre);
  }
});

