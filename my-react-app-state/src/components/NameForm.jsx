import { useState } from 'react';
const NameForm = () => {
    const [name, setName] = useState("");
    
    return (
        <div>
            <h2>Formulario de Nombre 😎</h2>
            <input
             type="text" 
             placeholder="Ingresa tu nombre"
             value={name}
             onChange={(evento) => setName(evento.target.value)}
             />
             <p>Hola: {name || "visitante 🧑‍💻"}</p>
        </div>
    )
}

export default NameForm