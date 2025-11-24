import React from "react";

export default function Spinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <div
        style={{
          width: 32,
          height: 32,
          border: "4px solid #e5e7eb",
          borderTopColor: "#111827",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
