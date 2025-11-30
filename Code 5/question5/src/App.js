import React from "react";
import Navbar from "./components/Navbar";
import UserPanel from "./components/UserPanel";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { useSelector } from "react-redux";

export default function App() {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme === "light" ? "#f3f4f6" : "#020617",
        color: theme === "light" ? "#111827" : "#e5e7eb",
        padding: "20px"
      }}
    >
      <Navbar />
      <UserPanel />
      <ThemeToggle />
    </div>
  );
}
