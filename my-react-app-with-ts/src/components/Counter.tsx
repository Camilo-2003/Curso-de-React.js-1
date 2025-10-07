import { useState } from "react";
const Counter = () => {
    const [count, setCount] = useState<number>(0);    

    const increment = () => setCount(prev => prev + 1);

    return (
        <div>
          <p>Contador: {count}</p>
          <button onClick={increment}>Increment</button>
        </div>
    )
}
export default Counter;