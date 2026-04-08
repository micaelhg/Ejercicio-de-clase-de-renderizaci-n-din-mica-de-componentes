import { useState } from "react";

function CarritoDeCompra() {
    const productos = [
      { id: 1, nombre: "manzana", precio: 500 },
      { id: 2, nombre: "pera", precio: 600 },
      { id: 3, nombre: "leche", precio: 1000 },
      { id: 4, nombre: "lomo", precio: 1500 }
    ];

    const [carrito, setCarrito] = useState([]) //Seteo carrito como arreglo

    function agregarAlCarrito(producto) {
        setCarrito([...carrito, producto]) // los"..." entrega el estado anterior del arreglo y agrega el producto

    }

    function eliminarDelCarrito(indexAEliminar) {
        const nuevoCarrito = carrito.filter((_, index) => index !== indexAEliminar) //Genera nuevo arreglo con todos los que no sean iguales al Index
        setCarrito(nuevoCarrito)

    }
    const total = carrito.reduce((acumulador, item)=>acumulador+item.precio,0) //toma elementos del arreglo y los resume en un solo valor

    return (
        <div>
            <h1>Tienda React</h1>
            <h2>Productos</h2>
            {productos.map((producto) => (
                <div key={producto.id}> 
                    <h3>{producto.nombre}</h3>
                    <p>Precio: ${producto.precio}</p>
                    <button onClick={()=> agregarAlCarrito(producto)}>Agregar al carrito</button>
                </div>
            ))}
            <h2>Carrito</h2>
            {carrito.length === 0 ? ( //condicional
                <p>El carrito esta vacio!</p>
            ):(carrito.map((item, index) => (
                <p key={index}>
                    {item.nombre} - {item.precio} 
                    <button onClick={()=> eliminarDelCarrito(index)}>Eliminar</button>
                </p>
            )))}
            <h3>Total: ${total}</h3>
        </div>
    )
}

export default CarritoDeCompra