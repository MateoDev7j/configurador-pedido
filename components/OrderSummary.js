export function crearOrderSummary(productos, onVaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";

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

  const btnVaciarCarrito = document.createElement("button");
  btnVaciarCarrito.innerText = "Vaciar carrito";
  btnVaciarCarrito.addEventListener("click", onVaciarCarrito);

  panel.append(totalProd, btnVaciarCarrito);
  return panel;
}
