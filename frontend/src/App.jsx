import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Trainers from "./pages/Trainers";
import Workouts from "./pages/Workouts";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Gym App</h1>
      <nav style={{ marginBottom: 12 }}>
        <Link to="/">Home</Link>{" | "}
        <Link to="/users">Users</Link>{" | "}
        <Link to="/trainers">Trainers</Link>{" | "}
        <Link to="/workouts">Workouts</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}