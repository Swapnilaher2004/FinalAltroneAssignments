import React from "react";
import ProductList from "./components/ProductList";

export default function App() {
  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        background: "#f3f4f6",
        fontFamily: "system-ui, sans-serif"
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Product Fetching Demo
      </h1>

      <ProductList />
    </div>
  );
}
