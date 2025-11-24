import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UserDetail from "./pages/UserDetail";
import UserForm from "./pages/UserForm";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main style={{ padding: 16, maxWidth: 1000, margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users/new" element={<UserForm />} />
          <Route path="/users/:id/edit" element={<UserForm editMode />} />
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  );
}
