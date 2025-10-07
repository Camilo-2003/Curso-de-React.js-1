import { useReducer } from "react";
const reducer = (state, action) => {
    switch (action.type) {
        case "Increment":
            return { count: state.count + 1 };
        case "Decrement":
            return { count: state.count - 1 };
        default:
            return state;
    }
}

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div>
            <p>Contador: {state.count}</p>
            <button onClick={() => dispatch({ type: "Increment" })}>Incrementar ➕</button>
            <button onClick={() => dispatch({ type: "Decrement"})} disabled={state.count <= 0}>Decrementar ➖</button>
        </div>
    )
}

export default Counter;