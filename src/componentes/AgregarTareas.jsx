import { useState } from "react";

function AgregarTareas(){
    const [tareas, setTareas] = useState(["Estudiar", "Practicar", "Descansar"]);
    const [tarea, setTarea] = useState("")
    
    function agregarTarea(event) {
        event.preventDefault() //Evita que se recargue la web
        console.log(tarea)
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