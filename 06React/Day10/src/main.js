import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState("");
  const [Result, setResult] = useState(0);

  function fibonnaci(n) {
    if (n <= 1) return 1; // Base case
    return fibonnaci(n - 1) + fibonnaci(n - 2); // ✅ Added 'return'
  }

  function generateResult() {
    setResult(fibonnaci(Number(number)));
  }

  return (
    <>
      <h1>Count is: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <div className="forms">
        <h2>Fibonnaci ans is: {Result}</h2>
        <input
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        ></input>
        <button onClick={generateResult}>Show fibonnaci</button>
        {/* ✅ Used function reference instead of inline logic */}
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
