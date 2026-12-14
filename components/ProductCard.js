export function crearProductCard(nombreProducto, imagen, precio, cantidadActual, onCambiarCantidad) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.id = `card-${nombreProducto}`;

  const nombreProd = document.createElement("h2");
  nombreProd.innerText = nombreProducto;
  nombreProd.id = `titulo-${nombreProducto}`;

  const image = document.createElement("img");
  image.src = imagen;
  image.alt = nombreProducto;
  image.id = `imagen-${nombreProducto}`;

  const spanPrecio = document.createElement("span");
  spanPrecio.innerText = `${precio}€`;
  spanPrecio.id = `spanPrecio-${nombreProducto}`;

  const spanCantidad = document.createElement("span");
  spanCantidad.innerText = cantidadActual;
  spanCantidad.id = `spanCantidad-${nombreProducto}`;

  const btnMas = document.createElement("button");
  btnMas.id = `btnMas-${nombreProducto}`;
  btnMas.innerText = "+";

  const btnMenos = document.createElement("button");
  btnMenos.id = `btnMenos-${nombreProducto}`;
  btnMenos.innerText = "-";

  btnMas.addEventListener("click", () => onCambiarCantidad(cantidadActual + 1));
  btnMenos.addEventListener("click", () => onCambiarCantidad(cantidadActual - 1));

  card.append(nombreProd, image, spanPrecio, spanCantidad, btnMas, btnMenos);

  return card;
}
