import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
// import { fetchUsers, deleteUser } from "../api"; // named import — must match exports
import { fetchUsers, deleteUser } from "../API/api"; // named import — must match exports
import UserList from "../components/UserList";
import Spinner from "../components/Spinner";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location && location.state && location.state.newUser) {
      const newUser = location.state.newUser;
      const normalized = {
        id: newUser.id || Date.now(),
        name: newUser.name || "",
        email: newUser.email || "",
        phone: newUser.phone || "",
        ...newUser,
      };
      setUsers((prev) => [normalized, ...prev]);
      try {
        window.history.replaceState({}, document.title);
      } catch (e) {}
    }
  }, [location]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        // debug: confirm fetchUsers exists
        if (typeof fetchUsers !== "function") {
          throw new Error(
            "fetchUsers is not a function — check src/api.js exports"
          );
        }

        const data = await fetchUsers();
        console.log("Loaded users:", data && data.length);
        setUsers(data);
      } catch (err) {
        console.error("load() caught error:", err);
        let msg = "Failed to load users";
        if (err && err.response) {
          msg = `Server error: ${err.response.status} ${err.response.statusText}`;
        } else if (err && err.request) {
          msg = "No response from server. Network or CORS issue.";
        } else if (err && err.message) {
          msg = "Error: " + err.message;
        }
        setError(msg);
        // fallback demo users so UI doesn't look empty during debug
        setUsers([
          {
            id: 9991,
            name: "Demo User A",
            email: "demoA@example.com",
            phone: "000-0000",
          },
          {
            id: 9992,
            name: "Demo User B",
            email: "demoB@example.com",
            phone: "111-1111",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setLoading(true);
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("delete failed:", err);
      alert("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>Users</h1>
      {loading && <Spinner />}
      {error && (
        <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>
      )}
      {!loading && <UserList users={users} onDelete={handleDelete} />}
    </div>
  );
}
