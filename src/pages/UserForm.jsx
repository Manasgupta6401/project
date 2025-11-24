import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import { createUser, fetchUser, updateUser } from "../api";
import { createUser, fetchUser, updateUser } from "../API/api";
import Spinner from "../components/Spinner";

export default function UserForm({ editMode = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  useEffect(() => {
    if (editMode && id) {
      const load = async () => {
        setLoading(true);
        try {
          const data = await fetchUser(Number(id));
          setForm({
            name: data.name || "",
            email: data.email || "",
            phone: data.phone || "",
            website: data.website || "",
          });
        } catch (err) {
          console.error(err);
          setError("Could not load user to edit.");
        } finally {
          setLoading(false);
        }
      };
      load();
    }
  }, [editMode, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (editMode && id) {
        await updateUser(Number(id), form);
        alert("User updated (simulated).");
        navigate("/"); // existing behaviour
      } else {
        const created = await createUser(form);
        // CHANGED: send the created user back to Home so it can add it to local state
        // Normalize returned object in case API response is minimal
        const normalized = {
          id: created.id || Date.now(),
          name: created.name || form.name,
          email: created.email || form.email,
          phone: created.phone || form.phone,
          website: created.website || form.website,
          ...created,
        };
        alert("User created (simulated). Returned id: " + normalized.id);
        navigate("/", { state: { newUser: normalized } }); // CHANGED: pass newUser in navigation state
      }
    } catch (err) {
      console.error(err);
      setError("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>
        {editMode ? "Edit User" : "Create User"}
      </h2>
      {error && (
        <div style={{ color: "#b91c1c", marginBottom: 8 }}>{error}</div>
      )}
      {loading && <Spinner />}

      {!loading && (
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8 }}>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>

          <label>
            Phone
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "8px 12px",
                background: "#2563eb",
                color: "#fff",
                borderRadius: 6,
              }}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              style={{ padding: "8px 12px", borderRadius: 6 }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
