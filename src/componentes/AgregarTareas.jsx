import { useState } from "react";

function AgregarTareas(){
    const [tareas, setTareas] = useState(["Estudiar", "Practicar", "Descansar"]); //Inicializa arreglo
    const [tarea, setTarea] = useState("") //Inicializa tarea vacía
    
    function agregarTarea(event) {
        event.preventDefault() //Evita que se recargue la web
        setTareas([...tareas,tarea]) //Crea un nuevo arreglo con las tareas existentes y agrega la nueva tarea
        setTarea("") //Setea la tarea
    }
    
    return (
        <div>
            <h1>Lista de tareas</h1>
            <form onSubmit={agregarTarea}>
                <input
                    type="text"
                    placeholder="Escribe una tarea"
                    value={tarea}
                    onChange={(evento)=> setTarea(evento.target.value)} //Input controlado
                />
                <button type="submit">Agregar</button>
            </form>
            <ul>
                {tareas.map((tarea, index) => (
                    <li key={index}> {tarea} </li>
                ))}
            </ul>

        </div>
    )
}

export default AgregarTareas