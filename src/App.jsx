import { useState } from 'react'
import './App.css'
import ListaProductos from './componentes/ListaProductos'
import PintarColores from './componentes/PintarColores'
import AgregarTareas from './componentes/AgregarTareas'
import CarritoDeCompra from './componentes/CarritoDeCompra'


function App() {

  return (
    <>
      <CarritoDeCompra/>
      <ListaProductos></ListaProductos>
      <PintarColores></PintarColores>
      <AgregarTareas />
  
    </>
  )
}

export default App
