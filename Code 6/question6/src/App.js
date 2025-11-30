import React from "react";
import Parent from "./components/Parent";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "20px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Parent />
    </div>
  );
}
