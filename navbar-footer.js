function getBasePath() {
  const path = decodeURIComponent(window.location.pathname).toLowerCase();

  if (path.includes("/paginas/sub/") || path.includes("\\paginas\\sub\\")) {
    return "../../";
  }
  if (path.includes("/paginas/") || path.includes("\\paginas\\")) {
    return "../";
  }
  return "./";
}

function actualizarContadorCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const totalItems = carrito.reduce((sum, prod) => sum + (prod.cantidad || 0), 0);
  const cartCountEl = document.getElementById("cartCount");

  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
    cartCountEl.style.display = totalItems > 0 ? "inline-block" : "none";
  }
}

function agregarAlCarrito(producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const existente = carrito.find((p) => p.nombre === producto.nombre);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: producto.cantidad || 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContadorCarrito();
}

window.actualizarContadorCarrito = actualizarContadorCarrito;
window.agregarAlCarrito = agregarAlCarrito;

document.addEventListener("DOMContentLoaded", () => {
  const basePath = getBasePath();

  if (!document.querySelector('link[href*="comun.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${basePath}comun.css`;
    document.head.appendChild(link);
  }

  const navHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark site-navbar py-3">
      <div class="container">
        <a class="navbar-brand" href="${basePath}index.html">
          <img src="${basePath}img/logo_mundo_pampa.png" alt="Mundo Pampa" class="logo-navbar">
        </a>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Menú"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto gap-lg-3">
            <li class="nav-item">
              <a class="nav-link" href="${basePath}index.html">Inicio</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="${basePath}paginas/pagina_vinos.html">Vinos</a>
            </li>
          </ul>

          <ul class="navbar-nav ms-lg-2 border-top border-lg-0 pt-3 pt-lg-0 mt-2 mt-lg-0">
            <li class="nav-item">
              <a href="${basePath}carrito.html" class="nav-link cart-nav-link position-relative" title="Carrito">
                <i class="bi bi-cart3 fs-4"></i>
                <span class="d-lg-none">Carrito</span>
                <span
                  id="cartCount"
                  class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-light text-black"
                  style="font-size: 0.7rem; display: none;"
                >0</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;

  const footerHTML = `
    <footer class="site-footer text-center">
      <div class="container">
        <p class="mb-0">© 2026 Mundo Pampa Diseño. Comunicamos y Entretenemos.</p>
      </div>
    </footer>`;

  document.body.insertAdjacentHTML("afterbegin", navHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  actualizarContadorCarrito();
});
