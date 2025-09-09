document.addEventListener("DOMContentLoaded", () => {
  // -----------------------
     // Toast configurado para notificaciones rápidas 
const Toast = Swal.mixin({
  toast: true,
  position: "top-start",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true
});

  // Selectores 
  // -----------------------
  const headerCart = document.querySelector(".content-shopping-cart");
  const headerCartNumber = document.querySelector(".content-shopping-cart .number");
  const cartModal = document.getElementById("cart-modal");           
  const cartCloseBtn = document.getElementById("cart-close");       
  const cartItemsContainer = document.getElementById("cart-items"); 
  const cartTotalPriceEl = document.getElementById("cart-total-price"); 
  const cartCheckoutBtn = document.getElementById("cart-checkout"); 
  const addButtons = document.querySelectorAll(".add-cart");

  // Comprueba que los elementos esenciales existen
  if (!headerCart || !headerCartNumber || !cartModal || !cartCloseBtn || !cartItemsContainer || !cartTotalPriceEl || !cartCheckoutBtn) {
    console.warn("carrito.js: falta algún elemento HTML necesario (ver selectores). Revisa ids: cart-modal, cart-close, cart-items, cart-total-price, cart-checkout");
    return;
  }

  // -----------------------
  // Estado del carrito
  // -----------------------
  const STORAGE_KEY = "cafe_cart";
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  // -----------------------
  // Utilidades
  // -----------------------
  function parsePrice(text) {
    if (!text) return 0;
    const cleaned = String(text).replace(/\s/g, "").replace("S/", "").replace("$", "").replace(",", ".");
    const m = cleaned.match(/(\d+(\.\d+)?)/);
    return m ? parseFloat(m[0]) : 0;
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function updateHeaderCounter() {
    const totalQty = cart.reduce((s, it) => s + (it.qty || 0), 0);
    headerCartNumber.textContent = `(${totalQty})`;
  }

  // -----------------------
  // Render del carrito (en el modal)
  // -----------------------
  function renderCart() {
    cartItemsContainer.innerHTML = "";

    if (!cart || cart.length === 0) {
      cartItemsContainer.innerHTML = `<p style="padding:12px;color:#666;margin:0">Tu carrito está vacío</p>`;
      cartTotalPriceEl.textContent = "0.00";
      updateHeaderCounter();
      saveCart();
      return;
    }

    let total = 0;
    cart.forEach((item) => {
      total += item.price * (item.qty || 1);

      // cada item
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      // usamos data-name para identificarlo de forma estable (por si cambian índices)
      itemEl.innerHTML = `
        <img src="${item.img || ''}" alt="${escapeHtml(item.name)}" style="width:64px;height:64px;object-fit:cover;border-radius:6px">
        <div class="cart-item-info" style="flex:1;margin-left:10px">
          <h4 style="margin:0 0 6px 0;font-size:1rem;color:var(--dark-color)">${escapeHtml(item.name)}</h4>
          <p style="margin:0;color:var(--primary-color);font-weight:600">S/ ${item.price.toFixed(2)}</p>
          <div class="cart-item-qty" style="margin-top:8px;display:inline-flex;gap:8px;align-items:center">
            <button class="btn-decrease" data-name="${escapeAttr(item.name)}">-</button>
            <span class="qty">${item.qty}</span>
            <button class="btn-increase" data-name="${escapeAttr(item.name)}">+</button>
          </div>
        </div>
        <button class="btn-remove" data-name="${escapeAttr(item.name)}" style="background:transparent;border:none;color:#d04444;cursor:pointer">Eliminar</button>
      `;
      cartItemsContainer.appendChild(itemEl);
    });

    cartTotalPriceEl.textContent = total.toFixed(2);
    updateHeaderCounter();
    saveCart();
  }

  // -----------------------
  // Delegación de eventos dentro del contenedor del carrito
  // -----------------------
  cartItemsContainer.addEventListener("click", (e) => {
    const inc = e.target.closest(".btn-increase");
    const dec = e.target.closest(".btn-decrease");
    const rem = e.target.closest(".btn-remove");

    if (inc) {
      const name = inc.dataset.name;
      const i = cart.findIndex(it => it.name === name);
      if (i >= 0) {
        cart[i].qty = (cart[i].qty || 1) + 1;
        renderCart();
      }
    } else if (dec) {
      const name = dec.dataset.name;
      const i = cart.findIndex(it => it.name === name);
      if (i >= 0) {
        if ((cart[i].qty || 1) > 1) cart[i].qty--;
        else cart.splice(i, 1);
        renderCart();
      }
    } else if (rem) {
      const name = rem.dataset.name;
      cart = cart.filter(it => it.name !== name);
      renderCart();
    }
  });

  // -----------------------
  // Añadir producto al carrito desde botones .add-cart
  // -----------------------
  addButtons.forEach(btn => {
    btn.addEventListener("click", (ev) => {
      // buscamos la tarjeta del producto (compatibilidad con tu HTML)
      const card = btn.closest(".card-product") || btn.closest(".product") || btn.closest("div");
      if (!card) {
        console.warn("No se encontró contenedor del producto");
        return;
      }

      // Nombre
      const nameEl = card.querySelector(".content-card-product h3") || card.querySelector("h3");
      const name = nameEl ? nameEl.textContent.trim() : "Producto";

      // Precio: tomamos el primer número que aparezca en .price
      const priceEl = card.querySelector(".content-card-product .price") || card.querySelector(".price");
      const priceText = priceEl ? (priceEl.childNodes[0] ? priceEl.childNodes[0].textContent : priceEl.textContent) : "0";
      const price = parsePrice(priceText);

      // Imagen
      const imgEl = card.querySelector(".container-img img") || card.querySelector("img");
      const img = imgEl ? imgEl.src : "";

      // Añadir / aumentar
      const existing = cart.find(it => it.name === name);
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
      } else {
        cart.push({ name, price: Number(price || 0), img, qty: 1 });
      }

      renderCart();
      Toast.fire({
      icon: "success",
      title: `${name} agregado al carrito`
    });
      // abrir modal para feedback
      cartModal.classList.add("active");
      cartModal.setAttribute("aria-hidden", "false");
    });
  });

  // -----------------------
  // Abrir / Cerrar modal
  // -----------------------
  headerCart.addEventListener("click", () => {
    const active = cartModal.classList.contains("active");
    if (active) {
      cartModal.classList.remove("active");
      cartModal.setAttribute("aria-hidden", "true");
    } else {
      renderCart();
      cartModal.classList.add("active");
      cartModal.setAttribute("aria-hidden", "false");
    }
  });

  cartCloseBtn.addEventListener("click", () => {
    cartModal.classList.remove("active");
    cartModal.setAttribute("aria-hidden", "true");
  });

  // cerrar cuando clic fuera del panel (si tu modal ocupa toda la ventana)
  window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("active");
      cartModal.setAttribute("aria-hidden", "true");
    }
  });

  // -----------------------
  // Botón pagar (simulación)
  // -----------------------
  cartCheckoutBtn.addEventListener("click", () => {
  if (!cart || cart.length === 0) {
    Toast.fire({
      icon: "warning",
      title: "El carrito está vacío"
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "¡Gracias por tu compra!",
    text: "Tu pago ha sido procesado con éxito.",
    confirmButtonText: "Aceptar"
  });

  cart = [];
  renderCart();
  cartModal.classList.remove("active");
  cartModal.setAttribute("aria-hidden", "true");
});

  // -----------------------
  // Inicializar vista
  // -----------------------
  renderCart();

  // -----------------------
  // Helpers: escape (protección mínima)
  // -----------------------
  function escapeHtml(s) {
    if (!s) return "";
    return String(s).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }
  function escapeAttr(s) {
    if (!s) return "";
    return String(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
});
