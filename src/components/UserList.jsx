import React from "react";
import { Link } from "react-router-dom";

export default function UserList({ users, onDelete }) {
  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{ textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ borderTop: "1px solid #eee" }}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone || "-"}</td>
              <td style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                <Link
                  to={`/users/${u.id}`}
                  style={{
                    padding: "6px 8px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                  }}
                >
                  View
                </Link>
                <Link
                  to={`/users/${u.id}/edit`}
                  style={{
                    padding: "6px 8px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                  }}
                >
                  Edit
                </Link>
                <button
                  onClick={() => u.id && onDelete(u.id)}
                  style={{
                    padding: "6px 8px",
                    background: "#ef4444",
                    color: "#fff",
                    borderRadius: 6,
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
