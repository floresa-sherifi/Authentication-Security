// src/pages/Dashboard.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <h1>Mirësevini, {user?.email}</h1>
      <button onClick={logout} style={{
        padding: "12px 24px",
        marginTop: "20px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "var(--accent)",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer"
      }}>Logout</button>
    </div>
  );
}