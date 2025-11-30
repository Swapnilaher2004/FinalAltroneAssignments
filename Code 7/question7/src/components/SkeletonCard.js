import React from "react";

export default function SkeletonCard() {
  return (
    <div
      style={{
        padding: "18px",
        background: "#f3f4f6",
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        marginBottom: "16px",
        animation: "pulse 1.4s infinite ease-in-out",
      }}
    >
      <div
        style={{
          height: "20px",
          width: "60%",
          background: "#e5e7eb",
          borderRadius: "6px",
          marginBottom: "10px",
        }}
      ></div>

      <div
        style={{
          height: "16px",
          width: "40%",
          background: "#e5e7eb",
          borderRadius: "6px",
        }}
      ></div>

      <style>
        {`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        `}
      </style>
    </div>
  );
}
