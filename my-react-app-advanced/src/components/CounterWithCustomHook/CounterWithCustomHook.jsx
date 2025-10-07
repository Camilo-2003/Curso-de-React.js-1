import useCounter from "../../hooks/useCounter";
const CounterWithCustomHook = () => {
    const {count, increment, decrement, reset} = useCounter();

    return (
        <div>
            <p>Contador: {count}</p>
            <button onClick={increment}>Incrementar</button>
            <button onClick={decrement} disabled={count <= 0}>Decrementar</button>
            <button onClick={reset}>Reiniciar</button>
        </div>
    )
}

export default CounterWithCustomHook