import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
// import { fetchUser } from "../api";
import { fetchUser } from "../API/api";
import Spinner from "../components/Spinner";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchUser(Number(id));
        setUser(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load user.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <div style={{ color: "#b91c1c" }}>{error}</div>;
  if (!user) return <div>No user found</div>;

  return (
    <div className="card">
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>{user.name}</h2>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      {user.address && (
        <p>
          <strong>Address:</strong> {user.address.city}, {user.address.street}
        </p>
      )}

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <Link
          to={`/users/${user.id}/edit`}
          style={{
            padding: "6px 10px",
            border: "1px solid #ddd",
            borderRadius: 6,
          }}
        >
          Edit
        </Link>
        <Link
          to="/"
          style={{
            padding: "6px 10px",
            border: "1px solid #ddd",
            borderRadius: 6,
          }}
        >
          Back
        </Link>
      </div>
    </div>
  );
}
