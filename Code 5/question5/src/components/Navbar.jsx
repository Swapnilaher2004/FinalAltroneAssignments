import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";

export default function Navbar() {
  const user = useSelector((state) => state.user.user);
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <header
      style={{
        padding: "14px 20px",
        display: "flex",
        justifyContent: "space-between",
        background: theme === "light" ? "#1d4ed8" : "#111827",
        color: "white",
        borderRadius: "8px"
      }}
    >
      <h1>Global vs Local State</h1>

      <div style={{ display: "flex", gap: "12px" }}>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button
              onClick={() => dispatch(logout())}
              style={{
                background: "white",
                color: "#111827",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <span>Guest</span>
        )}
      </div>
    </header>
  );
}
