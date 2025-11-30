import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";

export default function ThemeToggle() {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "16px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)"
      }}
    >
      <h2>Theme</h2>
      <p style={{ marginTop: "4px", color: "#4b5563" }}>
        Current theme: <strong>{theme}</strong>
      </p>

      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          marginTop: "10px",
          padding: "10px 16px",
          borderRadius: "6px",
          border: "none",
          background: "#111827",
          color: "white",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}
