import React, { useState, useCallback } from "react";
import TodoItem from "./TodoItem";

export default function Parent() {
  const [count, setCount] = useState(0);

  const tasks = [
    "Learn React",
    "Optimize Components",
    "Practice JavaScript",
    "Build Projects"
  ];

  // Stable function reference → prevents child re-renders
  const handleSelect = useCallback((task) => {
    console.log("Selected task:", task);
  }, []);

  return (
    <div
      style={{
        marginTop: "20px",
        background: "white",
        padding: "24px",
        borderRadius: "10px",
        maxWidth: "700px",
        margin: "40px auto",
        boxShadow: "0 1px 4px rgba(0,0,0,0.12)"
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>Performance Optimization Demo</h1>
      <p style={{ marginBottom: "20px", color: "#4b5563" }}>
        This example uses <strong>React.memo</strong> and <strong>useCallback</strong> to prevent
        unnecessary re-renders.
      </p>

      <div
        style={{
          padding: "16px",
          background: "#f3f4f6",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <p style={{ margin: 0 }}>Counter: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            marginTop: "10px",
            padding: "10px 14px",
            borderRadius: "6px",
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          Increase Counter
        </button>
      </div>

      <h2 style={{ marginBottom: "10px" }}>Todo List</h2>

      <ul style={{ padding: 0 }}>
        {tasks.map((task, index) => (
          <TodoItem key={index} text={task} onSelect={handleSelect} />
        ))}
      </ul>

      <p style={{ marginTop: "20px", fontSize: "0.9rem", color: "#6b7280" }}>
        Open your browser console to see which items re-render.
      </p>
    </div>
  );
}
