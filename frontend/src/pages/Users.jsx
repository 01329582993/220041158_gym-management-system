import React, { useEffect, useState } from "react";

const BASE = "http://localhost:5000";

export default function Users() {
  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    membershipType: "basic",
  });

  const fetchUsers = () => {
    fetch(`${BASE}/api/users`)
      .then((r) => r.json())
      .then(setList)
      .catch(console.error);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`${BASE}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        age: formData.age ? parseInt(formData.age) : undefined,
      }),
    })
      .then((r) => r.json())
      .then(() => {
        setFormData({ name: "", email: "", age: "", membershipType: "basic" });
        fetchUsers();
      })
      .catch(console.error);
  };

  return (
    <div>
      <h2>Users</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 24, padding: 16, border: "1px solid #ccc", borderRadius: 8 }}>
        <h3>Add New User</h3>
        <div style={{ marginBottom: 8 }}>
          <label>Name: </label>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email: </label>
          <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Age: </label>
          <input name="age" type="number" value={formData.age} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Membership: </label>
          <select name="membershipType" value={formData.membershipType} onChange={handleChange}>
            <option value="basic">Basic</option>
            <option value="premium">Premium</option>
            <option value="elite">Elite</option>
          </select>
        </div>
        <button type="submit">Add User</button>
      </form>

      <ul>
        {list && list.length ? (
          list.map((u) => (
            <li key={u._id || u.email || JSON.stringify(u)}>
              <strong>{u.name || "—"}</strong>
              {u.email ? ` — ${u.email}` : ""}
              {u.age ? ` — Age: ${u.age}` : ""}
              {u.membershipType ? ` — Membership: ${u.membershipType}` : ""}
            </li>
          ))
        ) : (
          <li>No users</li>
        )}
      </ul>
    </div>
  );
}