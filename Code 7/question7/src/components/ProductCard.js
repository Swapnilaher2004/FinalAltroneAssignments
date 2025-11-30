import React from "react";

export default function ProductCard({ product }) {
  return (
    <div
      style={{
        padding: "18px",
        background: "#ffffff",
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        marginBottom: "16px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)"
      }}
    >
      <h3 style={{ marginTop: 0 }}>{product.name}</h3>
      <p style={{ color: "#4b5563" }}>₹{product.price}</p>
    </div>
  );
}
