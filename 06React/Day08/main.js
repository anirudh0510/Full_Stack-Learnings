import React, { useState, useEffect } from "react";
import ReactDom from "react-dom/client";

function PasswordGenerator() {
  const [Password, setPassword] = useState("ABCDEF");
  const [Length, setLength] = useState(10);
  return (
    <>
      <h1>Password id: {Password} </h1>
      <div>
        <input type="range" min={5} max={50}></input>
        <label>Length is: {length}</label>

        <input type="checkbox"></input>
        <label>Number </label>

        <input type="checkbox"></input>
        <label>Number </label>
      </div>
    </>
  );
}
