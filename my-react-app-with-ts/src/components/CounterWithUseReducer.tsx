import { useReducer } from "react";

type State = { count: number };
type Action = { type: "Increment" | "Decrement" };

const reducer = (state: State, action: Action): State => {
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