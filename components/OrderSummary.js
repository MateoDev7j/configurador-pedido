// Ejemplo de objeto que recibe desde main.js:
// resumen = { totalUnidades: 2, importeTotal: 110, envioGratis: true }

import { createElement } from "react";

export function crearOrderSummary(productos , onVaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";
  for(producto of productos){
    const divProducto = document.createElement("div");
    const nombreArticulo= document.createElement("span");
    nombreArticulo.innerText=producto.nombre;
    const precioArticulo = document.createElement("span");
    precioArticulo.innerText=producto.precio;
    divProducto.appendChild(nombreArticulo,precioArticulo);
    panel.appendChild(divProducto);
  }
    let total= productos.reduce((acomulador,elemento)=>{
        return acomulador+elemento.precio;},0);
  // ... pinta los totales y conecta el botón al callback onVaciarCarrito() ...
    const totalProd = document.createElement("span");
    totalProd.innerText=total;
    panel.appendChild(totalProd);
    const btnVaciarCarrito=document.createElement("button");
    btnVaciarCarrito.addEventListener("click",onVaciarCarrito);
  return panel;
}