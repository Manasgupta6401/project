import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link to="/" style={{ fontWeight: 700, fontSize: 18 }}>
          User Manager
        </Link>
        <div>
          <Link to="/" style={{ marginRight: 12 }}>
            Home
          </Link>
          <Link
            to="/users/new"
            style={{
              padding: "6px 10px",
              background: "#2563eb",
              color: "#fff",
              borderRadius: 6,
            }}
          >
            Create User
          </Link>
        </div>
      </div>
    </nav>
  );
}
