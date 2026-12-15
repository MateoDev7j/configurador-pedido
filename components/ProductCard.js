export function crearProductCard(nombreProducto, imagen, precio, cantidadActual, onCambiarCantidad) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.id = `card-${nombreProducto}`;

  const nombre = document.createElement("h2");
  nombre.textContent = producto.nombre;

  const icono = document.createElement("span");
  icono.className = "product-icon";
  icono.textContent = producto.icono;
  icono.setAttribute("aria-hidden", "true");

  const precio = document.createElement("p");
  precio.textContent = producto.precio + " €";

  const cantidad = document.createElement("p");
  cantidad.textContent = "Cantidad: " + producto.cantidad + " de " + producto.stock;

  const botonMas = document.createElement("button");
  botonMas.textContent = "+";
  botonMas.disabled = producto.cantidad === producto.stock;
  botonMas.addEventListener("click", () => cambiarCantidad(producto, 1));

  const botonMenos = document.createElement("button");
  botonMenos.textContent = "−";
  botonMenos.disabled = producto.cantidad === 0;
  botonMenos.addEventListener("click", () => cambiarCantidad(producto, -1));

  tarjeta.append(nombre, icono, precio, cantidad, botonMas, botonMenos);
  return tarjeta;
}
