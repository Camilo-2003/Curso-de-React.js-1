import { useState, useEffect } from 'react'
const CounterWithEffect = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(`El contador cambió a: ${count}`);    
    }, [count])

    return (
        <div>
            <p>El contador está en: <span>{count}</span></p>
            <button onClick={() => setCount(count + 1)}>Incrementar</button>
            <button onClick={() => setCount(count - 1)} disabled={count <= 0}>Decrementar</button>
        </div>
    )
}

export default CounterWithEffect