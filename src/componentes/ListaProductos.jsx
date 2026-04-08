

function ListaProductos() {
  const productos = [
    { id: 3, nombre: "producto 1" },
    { id: 6, nombre: "producto 2" },
    { id: 1, nombre: "producto 3" },
  ];

  return (
    <>
      <h1>Lista de productos</h1>
      <ul>
        {productos.map((producto) => (
          <li key={producto.id}>{producto.nombre}</li>
        ))}
      </ul>
    </>
  );
}

export default ListaProductos;
