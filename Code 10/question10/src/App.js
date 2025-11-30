import React from "react";
import Counter from "./components/Counter";

export default function App() {
  return (
    <div
      style={{
        background: "#f3f4f6",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <Counter />
    </div>
  );
}
