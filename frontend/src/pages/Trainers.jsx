import React, { useEffect, useState } from "react";

const BASE = "http://localhost:5000";

export default function Trainers() {
  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    specialization: [],
    experienceYears: 1,
    hourlyRate: 15,
  });

  const fetchTrainers = () => {
    fetch(`${BASE}/api/trainers`)
      .then((r) => r.json())
      .then(setList)
      .catch(console.error);
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "specialization") {
      // Handle multi-select specialization
      const values = Array.from(e.target.selectedOptions, (option) => option.value);
      setFormData({ ...formData, specialization: values });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`${BASE}/api/trainers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        experienceYears: parseInt(formData.experienceYears),
        hourlyRate: parseInt(formData.hourlyRate),
      }),
    })
      .then((r) => r.json())
      .then(() => {
        setFormData({
          name: "",
          email: "",
          specialization: [],
          experienceYears: 1,
          hourlyRate: 15,
        });
        fetchTrainers();
      })
      .catch(console.error);
  };

  return (
    <div>
      <h2>Trainers</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 24, padding: 16, border: "1px solid #ccc", borderRadius: 8 }}>
        <h3>Add New Trainer</h3>
        <div style={{ marginBottom: 8 }}>
          <label>Name: </label>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email: </label>
          <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Specialization (Ctrl+Click to select multi): </label>
          <select name="specialization" multiple value={formData.specialization} onChange={handleChange} style={{ height: 100 }}>
            <option value="yoga">Yoga</option>
            <option value="cardio">Cardio</option>
            <option value="strength">Strength</option>
            <option value="pilates">Pilates</option>
            <option value="crossfit">Crossfit</option>
          </select>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Experience (Years): </label>
          <input name="experienceYears" type="number" min="1" value={formData.experienceYears} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Hourly Rate ($): </label>
          <input name="hourlyRate" type="number" min="10" value={formData.hourlyRate} onChange={handleChange} required />
        </div>
        <button type="submit">Add Trainer</button>
      </form>

      <ul>
        {list && list.length ? (
          list.map((t) => (
            <li key={t._id || t.email || JSON.stringify(t)}>
              <strong>{t.name || "—"}</strong>
              {t.specialization && t.specialization.length ? ` — Spec: ${t.specialization.join(", ")}` : ""}
              {t.experienceYears || t.experienceYears === 0 ? ` — ${t.experienceYears} yrs` : ""}
              {t.hourlyRate ? ` — $${t.hourlyRate}/hr` : ""}
              {t.email ? ` — ${t.email}` : ""}
            </li>
          ))
        ) : (
          <li>No trainers</li>
        )}
      </ul>
    </div>
  );
}