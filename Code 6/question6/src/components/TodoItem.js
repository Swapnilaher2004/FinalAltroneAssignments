import React from "react";

function TodoItem({ text, onSelect }) {
  console.log("Rendering item:", text);

  return (
    <li
      onClick={() => onSelect(text)}
      style={{
        padding: "12px",
        marginBottom: "10px",
        background: "#eef2ff",
        borderRadius: "8px",
        cursor: "pointer",
        borderLeft: "4px solid #4f46e5",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {text}
    </li>
  );
}

// Memo prevents re-render unless props change
export default React.memo(TodoItem);
