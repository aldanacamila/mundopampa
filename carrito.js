const carritoContainer = document.getElementById("carrito-contenido");

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  if (typeof window.actualizarContadorCarrito === "function") {
    window.actualizarContadorCarrito();
  }
}

const IMAGENES_CORREGIDAS = {
  "img/vino_box_premium.png": "img/vinos_box_premium.png",
  "img/vino_caja_personalizada.png": "img/vinos_caja personalizada.png",
  "img/vino_cincuenta.png": "img/vino_cincuenta-1.png",
};

function rutaImagen(imagen) {
  if (!imagen) return "img/logo_mundo_pampa.png";

  let ruta = imagen.startsWith("/") ? imagen.slice(1) : imagen;
  ruta = IMAGENES_CORREGIDAS[ruta] || ruta;

  return encodeURI(ruta);
}

function renderizarCarrito() {
  const carrito = obtenerCarrito();
  carritoContainer.innerHTML = "";

  if (carrito.length === 0) {
    carritoContainer.innerHTML = `
      <p class="text-secondary">Tu carrito está vacío.</p>
      <a href="paginas/pagina_vinos.html" class="btn btn-outline-light rounded-pill mt-2">Ver vinos</a>
    `;
    return;
  }

  let totalGeneral = 0;

  carrito.forEach((producto, index) => {
    const subtotal = producto.precio * producto.cantidad;
    totalGeneral += subtotal;

    const item = document.createElement("div");
    item.className = "producto-carrito";

    item.innerHTML = `
      <img src="${rutaImagen(producto.imagen)}" alt="${producto.nombre}">
      <div class="descripcion">
        <strong>${producto.nombre}</strong><br>
        $${producto.precio.toLocaleString("es-AR")} c/u
      </div>
      <div class="contador">
        <button type="button" onclick="cambiarCantidad(${index}, -1)">−</button>
        <span>${producto.cantidad}</span>
        <button type="button" onclick="cambiarCantidad(${index}, 1)">+</button>
      </div>
      <div class="precio-total">
        $${subtotal.toLocaleString("es-AR")}
      </div>
    `;

    carritoContainer.appendChild(item);
  });

  const totalHTML = document.createElement("div");
  totalHTML.className = "total-general mt-4";
  totalHTML.innerHTML = `<h4>Total: $${totalGeneral.toLocaleString("es-AR")}</h4>`;
  carritoContainer.appendChild(totalHTML);
}

function cambiarCantidad(index, cambio) {
  const carrito = obtenerCarrito();
  carrito[index].cantidad += cambio;

  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }

  guardarCarrito(carrito);
  renderizarCarrito();
}

function enviarPedidoWhatsApp() {
  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
  }

  const numeroVendedor = "5493874488640";

  let mensaje = "Hola! Quiero realizar el siguiente pedido:%0A%0A";
  let total = 0;

  carrito.forEach((producto) => {
    const subtotal = producto.precio * producto.cantidad;
    total += subtotal;

    mensaje += `• ${producto.nombre}%0A`;
    mensaje += `Cantidad: ${producto.cantidad}%0A`;
    mensaje += `Subtotal: $${subtotal.toLocaleString("es-AR")}%0A%0A`;
  });

  mensaje += `TOTAL: $${total.toLocaleString("es-AR")}`;

  window.open(`https://wa.me/${numeroVendedor}?text=${mensaje}`, "_blank");
}

window.cambiarCantidad = cambiarCantidad;
window.enviarPedidoWhatsApp = enviarPedidoWhatsApp;

document.addEventListener("DOMContentLoaded", renderizarCarrito);
