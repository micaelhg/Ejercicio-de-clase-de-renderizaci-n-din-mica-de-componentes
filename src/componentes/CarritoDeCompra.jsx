import { useState } from "react";

function CarritoDeCompra() {
    const productos = [
      { id: 1, nombre: "manzana", precio: 500 },
      { id: 2, nombre: "pera", precio: 600 },
      { id: 3, nombre: "leche", precio: 1000 },
      { id: 4, nombre: "lomo", precio: 1500 }
    ];



    return (
        <div>
            <h1>Tienda React</h1>
            <h2>Productos</h2>
            {productos.map((producto) => (
                <div key={producto.id}> 
                    <h3>{producto.nombre}</h3>
                    <p>Precio: ${producto.precio}</p>
                    <button>Agregar al carrito</button>
                </div>
            ))}
        </div>
    )
}

export default CarritoDeCompra