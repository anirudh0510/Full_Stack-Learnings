import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Increment from "./increment";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Counter is: {count}</h1>
      <Increment count={count} setCount={setCount} />
    </>
  );
}

function Increment({ count, setCount }) {
  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
