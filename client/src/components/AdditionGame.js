// Save this in src/components/FindNumberGame.js
import React, { useState } from 'react';

export default function FindNumberGame() {
  const [target] = useState(Math.floor(Math.random() * 10) + 1);
  const [message, setMessage] = useState("");

  const checkNumber = (num) => {
    setMessage(num === target ? "🎉 Correct!" : "❌ Try again!");
  };

  return (
    <div className="find-number-game">
      <h2>Find the Number</h2>
      <p>Find the number: {target}</p>
      {[...Array(10)].map((_, i) => (
        <button key={i} onClick={() => checkNumber(i + 1)}>
          {i + 1}
        </button>
      ))}
      <p>{message}</p>
    </div>
  );
}
