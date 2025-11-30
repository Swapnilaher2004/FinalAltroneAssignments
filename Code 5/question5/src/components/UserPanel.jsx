import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/userSlice";

export default function UserPanel() {
  const [nameInput, setNameInput] = useState(""); // Local state
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    dispatch(login(nameInput.trim())); // Global state update
    setNameInput(""); // local state reset
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "16px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h2>User Panel</h2>
      <p style={{ marginTop: "4px", color: "#4b5563" }}>
        Local state handles the input box. Global state stores the logged-in user.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
        <input
          type="text"
          placeholder="Enter your name"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 16px",
            borderRadius: "6px",
            border: "none",
            background: "#1d4ed8",
            color: "white",
          }}
        >
          Login
        </button>
      </form>

      <div style={{ marginTop: "12px" }}>
        {user ? (
          <strong>Global User: {user.name}</strong>
        ) : (
          <span>No user logged in</span>
        )}
      </div>
    </div>
  );
}
