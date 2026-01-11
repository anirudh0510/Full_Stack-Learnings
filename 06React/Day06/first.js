import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function Count() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);

    return (
        <div className="first">
            <h1>Count is: {count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Count />);
