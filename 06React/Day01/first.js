import React from "react";
import ReactDOM from "react-dom/client";

// Using React.createElement
const element = React.createElement(
  "h1",
  { id: "first", className: "anirudh", style: { backgroundColor: "black", color: "pink" } },
  "Hello Coder Army"
);

// Using JSX
const newElement = <h1>Hello Bhai</h1>;

// Wrapping elements in a div
const div1 = React.createElement("div", {}, [element, newElement]);

// Rendering the elements to the root
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(div1);


const newwElement=(
    <>
        <h1 id="first" className="second">fgnldsnkgs{name}</h1> 
        <h2>skjfnljfknredz</h2>
    </>
)