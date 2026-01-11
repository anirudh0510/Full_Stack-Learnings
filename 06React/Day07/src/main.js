import React, { useState } from "react";
import ReactDOM from "react-dom/client"; // Corrected ReactDom to ReactDOM

// Background color changer
// re-render: call the function again
function Main() {
  const [color, setColor] = useState("black");
  document.body.style.backgroundColor = color;
  return (
    <>
      <h1>Background Color changer</h1>
      <div className="but">
        <button
          style={{ backgroundColor: "red" }}
          onClick={() => setColor("red")}
        >
          Red
        </button>
        <button
          style={{ backgroundColor: "blue" }}
          onClick={() => setColor("blue")}
        >
          {" "}
          Blue
        </button>
        <button
          style={{ backgroundColor: "orange" }}
          onClick={() => setColor("orange")}
        >
          Orang
        </button>
        <button
          style={{ backgroundColor: "green" }}
          onClick={() => setColor("green")}
        >
          Green
        </button>
        <button
          style={{ backgroundColor: "pink" }}
          onClick={() => setColor("pink")}
        >
          Pink
        </button>
      </div>
    </>
  );
}

// Corrected 'Document' to 'document'
ReactDOM.createRoot(document.getElementById("root")).render(<Main />);

//33.3
