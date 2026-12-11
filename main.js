import { crearProductCard } from './components/ProductCard.js';
import { crearOrderSummary } from './components/OrderSummary.js';

const productos = [
  { id: 1, imagen: "https://www.google.com/aclk?sa=L&ai=DChsSEwir7s6msMuYAxUiOwYAHWFbAvMYACICCAEQAxoCd3M&co=1&ase=2&gclid=CjwKCAiA2-7YBhAJEiwAsJQcKUmMkJY52ZllFIBpvjzu3MEnorLGw9pJrFODmjCKp_XYxJob0GZzahoCN6EQAvD_BwE&cid=CAASuwHkaJ-xTzXscdXxBR4QeEyGHN1yUHuN4Li6SDQ0mmS-PZflIPZNtzFJyvRz9ErQGEcYk51eQ-5mbjVh28BYhWfUJdzaOOiBErcaMBdaXK35SoNsP6xeE1WEUqrstWhPO-rTbeinVSjrOriYIcrrjJ0nhiiT_hScESiDCGzpyHhYDgmW3Y49cyH1DVssyCG5rlmRKlbzL81EiG1VKC7vt7bzegWJqRX6ZvmwUOSUwU5EFcnOo8acGf3dnB-q&cce=2&category=acrcp_v1_32&sig=AOD64_1fmTu5CFQarsAVDQ3OgYka4eRbMg&ctype=5&q=&nis=4&ved=2ahUKEwjZmsumsMuYAxU3dqQEHW3RNUUQ9aACKAB6BAgLEC4&adurl=", nombre: "Teclado Mecánico RGB", precio: 65, stock: 4 },
  { id: 2, imagen: "https://www.google.com/aclk?sa=L&ai=DChsSEwjl8-KzscuYAxWXtWgJHVPnLPkYACICCAEQCRoCd2Y&ae=2&co=1&ase=2&gclid=CjwKCAiA2-7YBhAJEiwAsJQcKQOdzUuxujUdzw-sU7z2q0WyupBWyaJq-j2Ot329Jq4WMENS4_4ROhoC0PUQAvD_BwE&cid=CAASmAHkaHn_ov90WZF1QDxtLmysssPyEVCxoHGcazgVgiftCHBrRPYYIlOb43Tnsw5uiMTl90ziPiVGiUuSgUWuawskkornt5El3NUZNfXj--FVz84In3DB8WM4YFOM1kiNI3neZ6Cl5N1dWKypioPQ_uXhwvwwYCVSTN92H6NPQA0EaSlEofbGVJsBTywc5BqKS9tXkCw8Qt6WZw&cce=2&category=acrcp_v1_71&sig=AOD64_1MlxEZzJSP9QXCDYuwYWutXFPb8A&ctype=5&q=&nis=4&ved=2ahUKEwixvt6zscuYAxXiKvsDHfYENHcQ9aACKAB6BAgMEHk&adurl=", nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2 },
  { id: 3, imagen: "https://www.google.com/aclk?sa=L&ai=DChsSEwjFtOW9scuYAxVU_XkEHUYjONUYACICCAEQAxoCd2Y&co=1&ase=2&gclid=CjwKCAiA2-7YBhAJEiwAsJQcKc64XBeyYbN_WxVQ6cP667_wlX7oiMG7ea9eBSIsl_WEtquQRb-6iRoCF6oQAvD_BwE&cid=CAASuwHkaMGXI6NuPqxQ0r4K9zE8aL7gFE2klGqfFc_P4bPgZi-Fv2eGh8c6n00CfcA0cpY3LniDt9QdAWznXRjTxFTofkdo8oZdLBSiaV36wScl6C71JUY6C9kxJGuGHEfbNTBzCIno_AQtntdG8SV0z2DOiHzHV2b6Gd3GyHVPXV7n4yPi8hkvLySPMGiZ1pcuz8nkfEmwcA1OfJN3MVzWeLHFiBN-lifoQFjJDzSHwP5PSSnBaD-TVFjlojAq&cce=2&category=acrcp_v1_32&sig=AOD64_0FeH1aHWF-PZfjqButPPhOTIMnfQ&ctype=5&q=&nis=4&ved=2ahUKEwjt9eC9scuYAxWaSKQEHdnxPMUQ9aACKAB6BAgIECw&adurl=", nombre: "Alfombrilla XL", precio: 18, stock: 10 }
];

// Ejemplo de estado de cantidades seleccionadas: { [idProducto]: cantidad }
let seleccion = {
  1: 0,
  2: 0,
  3: 0
};


let catalogo = document.getElementById("catalogo");
let resumen = document.getElementById("resumen");

function cambiarCantidad(event, productoId)
{
    if(event.value === "mas")
    {
        productoId.stock--;
        
        for(let i = 1;i <= seleccion.lenght--;i++)
        if(productoId === seleccion[i].key)
        {
            seleccion[i].value++;
        }
    }
    else if(event.value === "menos")
    {
        productoId.stock++;

        for(let i = 1;i <= seleccion.lenght--;i++)
        if(productoId === seleccion[i].key)
        {
            seleccion[i].value--;
        }
    }
    else
    {
        alert("No se pueden añadir mas productos");
    }
}


for(let producto of productos)
{
    let cartaCatalogo = crearProductCard(producto.nombre, producto.imagen, producto.precio, producto.stock, cambiarCantidad);

    catalogo.appendChild(cartaCatalogo);
}

