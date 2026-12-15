export function crearOrderSummary(productos, vaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";

  const titulo = document.createElement("h2");
  titulo.textContent = "Resumen del pedido";
  panel.appendChild(titulo);

  let total = 0;
  for (const producto of productos) {
    if (producto.cantidad > 0) {
      const subtotal = producto.precio * producto.cantidad;
      const linea = document.createElement("p");
      linea.textContent = producto.cantidad + " × " + producto.nombre + " = " + subtotal + " €";
      panel.appendChild(linea);
      total += subtotal;
    }
  }

  const textoTotal = document.createElement("strong");
  textoTotal.textContent = "Total: " + total + " €";

  const botonVaciar = document.createElement("button");
  botonVaciar.textContent = "Vaciar carrito";
  botonVaciar.disabled = total === 0;
  botonVaciar.addEventListener("click", vaciarCarrito);

  panel.append(textoTotal, botonVaciar);
  return panel;
}
