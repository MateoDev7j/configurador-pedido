// Firma esperada:
export function crearProductCard(productoId, nombreProducto, imagen, precio, cantidadActual, onCambiarCantidad) {
  let card = document.createElement("article");
  card.className = "product-card";
  card.id="card",nombreProducto;
  let nombreProd = document.createElement("h2");
  nombreProd.innerText=nombreProducto;
  nombreProd.id="titulo",nombreProducto;
  let image = document.createElement("img");
  image.src=imagen;
  image.alt=nombreProducto;
  image.id="imagen",nombreProducto;
  let spanPrecio = document.createElement("span");
  spanPrecio.innerText = precio + " €";
  spanPrecio.id="spanPrecio",nombreProducto;
  const spanCantidad = document.createElement("span");
  spanCantidad.textContent = cantidadActual;
  spanCantidad.id="spanCantidad",nombreProducto;
  let btnMas = document.createElement("button");
  btnMas.id = "btnMas-" + productoId;
  btnMas.value = "mas";
  btnMas.textContent = "+";

  let btnMenos = document.createElement("button");
  btnMenos.id = "btnMenos-" + productoId;
  btnMenos.value = "menos";
  btnMenos.textContent = "-";
  // ... creación de nodos internos y eventos ...
  // Al pulsar "+" o "-", el componente NO modifica los datos por su cuenta;
  // avisa hacia arriba llamando al callback:
  btnMas.addEventListener("click",onCambiarCantidad);
  btnMenos.addEventListener("click",onCambiarCantidad);
  card.append(nombreProd, image, spanPrecio, spanCantidad, btnMas, btnMenos);

  // onCambiarCantidad(producto.id, cantidadActual + 1);

  return card;
}
//nombreProducto, imagen, precio, stock, boton