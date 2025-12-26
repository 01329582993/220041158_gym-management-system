require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./server"); // we’ll make server.js export connectDB
const userRoutes = require("./routes/routes"); // you currently have routes/routes.js
const trainerRoutes = require("./routes/trainerRoutes");
const workoutRoutes = require("./routes/workoutRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// sanity checks (prevents “handler must be a function” mystery)
console.log("typeof userRoutes:", typeof userRoutes);
console.log("typeof trainerRoutes:", typeof trainerRoutes);
console.log("typeof workoutRoutes:", typeof workoutRoutes);

app.use("/api/users", userRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/workouts", workoutRoutes);

app.get("/", (req, res) => res.send("Gym Management API is running"));

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
