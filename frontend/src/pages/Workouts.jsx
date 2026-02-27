import React, { useEffect, useState } from "react";

const BASE = "http://localhost:5000";

export default function Workouts() {
  const [list, setList] = useState([]);
  const [users, setUsers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    user: "",
    trainer: "",
    scheduledAt: "",
    workoutTypes: [],
    notes: "",
  });

  const fetchWorkouts = () => {
    fetch(`${BASE}/api/workouts`)
      .then((r) => r.json())
      .then(setList)
      .catch(console.error);
  };

  const fetchDependencies = () => {
    fetch(`${BASE}/api/users`)
      .then((r) => r.json())
      .then(setUsers)
      .catch(console.error);
    fetch(`${BASE}/api/trainers`)
      .then((r) => r.json())
      .then(setTrainers)
      .catch(console.error);
  };

  useEffect(() => {
    fetchWorkouts();
    fetchDependencies();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "workoutTypes") {
      const values = Array.from(e.target.selectedOptions, (option) => option.value);
      setFormData({ ...formData, workoutTypes: values });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`${BASE}/api/workouts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        user: formData.user || undefined,
        trainer: formData.trainer || undefined,
        scheduledAt: formData.scheduledAt ? new Date(formData.scheduledAt) : undefined,
      }),
    })
      .then((r) => r.json())
      .then(() => {
        setFormData({
          title: "",
          user: "",
          trainer: "",
          scheduledAt: "",
          workoutTypes: [],
          notes: "",
        });
        fetchWorkouts();
      })
      .catch(console.error);
  };

  return (
    <div>
      <h2>Workouts</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 24, padding: 16, border: "1px solid #ccc", borderRadius: 8 }}>
        <h3>Schedule New Workout</h3>
        <div style={{ marginBottom: 8 }}>
          <label>Title: </label>
          <input name="title" value={formData.title} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>User: </label>
          <select name="user" value={formData.user} onChange={handleChange}>
            <option value="">Select User</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Trainer: </label>
          <select name="trainer" value={formData.trainer} onChange={handleChange}>
            <option value="">Select Trainer</option>
            {trainers.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name} ({t.email})
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Scheduled At: </label>
          <input name="scheduledAt" type="datetime-local" value={formData.scheduledAt} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Workout Types (Ctrl+Click): </label>
          <select name="workoutTypes" multiple value={formData.workoutTypes} onChange={handleChange} style={{ height: 80 }}>
            <option value="yoga">Yoga</option>
            <option value="cardio">Cardio</option>
            <option value="strength">Strength</option>
            <option value="pilates">Pilates</option>
            <option value="crossfit">Crossfit</option>
          </select>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Notes: </label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} style={{ width: "100%", height: 60 }} />
        </div>
        <button type="submit">Schedule Workout</button>
      </form>

      <ul>
        {list && list.length ? (
          list.map((w) => (
            <li key={w._id || w.title || JSON.stringify(w)} style={{ marginBottom: 12 }}>
              <strong>{w.title || "—"}</strong>
              <div style={{ marginLeft: 12 }}>
                {w.user ? <div>User: {typeof w.user === "object" ? w.user.name : w.user}</div> : null}
                {w.trainer ? (
                  <div>
                    Trainer: {typeof w.trainer === "object" ? (w.trainer.name || w.trainer._id) : w.trainer}
                  </div>
                ) : null}
                {w.scheduledAt ? <div>Scheduled: {new Date(w.scheduledAt).toLocaleString()}</div> : null}
                {w.workoutTypes && w.workoutTypes.length ? <div>Types: {w.workoutTypes.join(", ")}</div> : null}
                {w.notes ? <div>Notes: {w.notes}</div> : null}
                {w.status ? <div>Status: {w.status}</div> : null}
              </div>
            </li>
          ))
        ) : (
          <li>No workouts</li>
        )}
      </ul>
    </div>
  );
}