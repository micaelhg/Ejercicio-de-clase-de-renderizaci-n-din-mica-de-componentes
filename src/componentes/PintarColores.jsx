function PintarColores() {
    const colores = ["red", "blue", "green", "orange", "yellow"]
    return (
        <div> 
            <h1>Lista de colores</h1>
            <ul>
                {colores.map((color, index)=>(
                    <li key={index} style={{ color: color }} >{color}</li>

                ))}
            </ul>
        </div>
    )
}

export default PintarColores