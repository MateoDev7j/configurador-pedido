    import { crearProductCard } from "./components/ProductCard.js";
    import { crearOrderSummary } from "./components/OrderSummary.js";

    const productos = [
        { nombre: "Teclado Mecánico RGB", icono: "⌨️", precio: 65, stock: 4, cantidad: 0 },
        { nombre: "Ratón Inalámbrico Pro", icono: "🖱️", precio: 45, stock: 2, cantidad: 0 },
        { nombre: "Alfombrilla XL", icono: "▰", precio: 18, stock: 10, cantidad: 0 }
    ];

    const catalogo = document.getElementById("catalogo");
    const resumen = document.getElementById("resumen");

    function cambiarCantidad(producto, cambio) 
    {
        const nuevaCantidad = producto.cantidad + cambio;

        if (nuevaCantidad >= 0 && nuevaCantidad <= producto.stock) 
        {
            producto.cantidad = nuevaCantidad;
            actualizarPagina();
        }
    }

    function vaciarCarrito() 
    {
        for (const producto of productos) 
        {
            producto.cantidad = 0;
        }
        actualizarPagina();
    }

    function actualizarPagina() 
    {
        catalogo.innerHTML = "";
        resumen.innerHTML = "";

        for (const producto of productos) 
        {
            const tarjeta = crearProductCard(producto, cambiarCantidad);
            catalogo.appendChild(tarjeta);
        }

        resumen.appendChild(crearOrderSummary(productos, vaciarCarrito));
    }

    actualizarPagina();
