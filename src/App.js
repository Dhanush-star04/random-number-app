import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState(null);

  function handleGenerate() {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setNumber(randomNum);
  }

  return (
    <div className="rng-container">
      <h1>Random Number Generator</h1>

      {number === null ? (
        <p className="placeholder">No number generated yet</p>
      ) : (
        <div className="number-display">{number}</div>
      )}

      <button className="btn" onClick={handleGenerate}>
        Generate Random Number
      </button>
    </div>
  );
}

export default App;