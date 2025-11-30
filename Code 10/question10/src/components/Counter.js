import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // FIX: Functional updates ensure React uses the most recent state
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "24px",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "14px" }}>Fixed React Counter</h2>

      <p
        style={{
          fontSize: "1.4rem",
          marginBottom: "16px",
          color: "#111827",
        }}
      >
        Count: <strong>{count}</strong>
      </p>

      <button
        onClick={increment}
        style={{
          padding: "12px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Increase by +2
      </button>
    </div>
  );
}
