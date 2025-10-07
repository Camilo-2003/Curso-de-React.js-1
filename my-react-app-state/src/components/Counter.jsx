import { useState } from "react";
const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>El contador está en: <span>{count}</span></p>
            <button onClick={() => setCount(count + 1)}>Incrementar</button>
            <button onClick={() => setCount(count - 1)} disabled={count <= 0}>Decrementar</button> 
        </div>
    )
}

export default Counter

