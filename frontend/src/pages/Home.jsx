import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();
  return (
    <div>
      <h2>Home</h2>
      <p>Click a button to view records for each schema:</p>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => nav("/users")}>Users</button>
        <button onClick={() => nav("/trainers")}>Trainers</button>
        <button onClick={() => nav("/workouts")}>Workouts</button>
      </div>
    </div>
  );
}