import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";

const client = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// fetch all users
export async function fetchUsers() {
  const res = await client.get("/users");
  return res.data;
}

// fetch one user by id
export async function fetchUser(id) {
  const res = await client.get(`/users/${id}`);
  return res.data;
}

// create (simulated)
export async function createUser(user) {
  const res = await client.post("/users", user);
  return res.data;
}

// update (simulated)
export async function updateUser(id, user) {
  const res = await client.put(`/users/${id}`, user);
  return res.data;
}

// delete (simulated)
export async function deleteUser(id) {
  await client.delete(`/users/${id}`);
}
