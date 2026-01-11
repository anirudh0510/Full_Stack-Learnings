import React from "react";
import ReactDom from "react-dom/client"

const element1=<h1>Hello Coder army</h1>

function greet(name) {
    return <h2>{name}</h2>
}



const root=ReactDom.createRoot(document.getElementById('root'));
root.render(greet("anirudh"));
