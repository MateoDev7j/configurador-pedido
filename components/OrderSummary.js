export function crearOrderSummary(productos, vaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";

  const titulo = document.createElement("h2");
  titulo.textContent = "Resumen del pedido";
  panel.appendChild(titulo);

  let total = 0;
  for (const producto of productos) {
    const divProducto = document.createElement("div");
    
    const nombreArticulo = document.createElement("span");
    nombreArticulo.innerText = producto.nombre;
    
    const precioArticulo = document.createElement("span");
    precioArticulo.innerText = ` ${producto.precio}€`;
    
    divProducto.append(nombreArticulo, precioArticulo);
    panel.appendChild(divProducto);
  }

  const total = productos.reduce((acumulador, elemento) => acumulador + elemento.precio, 0);

  const totalProd = document.createElement("span");
  totalProd.innerText = `Total: ${total}€`;

  const botonVaciar = document.createElement("button");
  botonVaciar.textContent = "Vaciar carrito";
  botonVaciar.disabled = total === 0;
  botonVaciar.addEventListener("click", vaciarCarrito);

  panel.append(textoTotal, botonVaciar);
  return panel;
}
