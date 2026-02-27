require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/userModel");
const Trainer = require("./models/trainerModel");
const Workout = require("./models/workoutModel");

const BASE = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;

async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const txt = await res.text();
  try { return JSON.parse(txt); } catch { return txt; }
}

async function seed() {
  console.log("Seeding:", BASE);

  // users
  const users = [
    { name: "Alice Johnson", email: "alice@example.com", age: 28, membership: "gold" },
    { name: "Bob Smith", email: "bob@example.com", age: 35, membership: "silver" },
    { name: "Cara Diaz", email: "cara@example.com", age: 22, membership: "bronze" },
    { name: "Derek Lee", email: "derek@example.com", age: 40, membership: "gold" },
    { name: "Eva Green", email: "eva@example.com", age: 31, membership: "silver" },
  ];
  for (const u of users) {
    try { console.log("POST /api/users", await post("/api/users", u)); } catch(e){ console.error(e); }
  }

  // trainers
  const trainers = [
    { name: "Tom Trainer", specialty: "cardio", experience: 6, email: "tom@gym.com" },
    { name: "Sam Strong", specialty: "strength", experience: 8, email: "sam@gym.com" },
    { name: "Nina Flex", specialty: "yoga", experience: 4, email: "nina@gym.com" },
    { name: "Oscar Pace", specialty: "running", experience: 5, email: "oscar@gym.com" },
    { name: "Lina Core", specialty: "pilates", experience: 3, email: "lina@gym.com" },
  ];
  const createdTrainers = [];
  for (const t of trainers) {
    try { createdTrainers.push(await post("/api/trainers", t)); } catch(e){ console.error(e); }
  }

  // workouts (try to attach a trainer id if available)
  const trainerId = createdTrainers.find(x => x && x._id) ? createdTrainers[0]._id : undefined;
  const workouts = [
    { title: "Morning Cardio", description: "30 min HIIT", duration: 30, difficulty: "medium", trainer: trainerId },
    { title: "Strength Blast", description: "Full body weights", duration: 45, difficulty: "hard", trainer: trainerId },
    { title: "Yoga Flow", description: "Stretch and flow", duration: 40, difficulty: "easy", trainer: trainerId },
    { title: "Endurance Run", description: "5km structured run", duration: 35, difficulty: "medium", trainer: trainerId },
    { title: "Core Focus", description: "Abs and back", duration: 25, difficulty: "easy", trainer: trainerId },
  ];
  for (const w of workouts) {
    try { console.log("POST /api/workouts", await post("/api/workouts", w)); } catch(e){ console.error(e); }
  }

  console.log("Seeding finished.");
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  await User.deleteMany({});
  await Trainer.deleteMany({});
  await Workout.deleteMany({});

  const users = await User.insertMany([
    { name: "Amin", email: "amin@gmail.com", age: 22, membershipType: "basic" },
    { name: "Sara", email: "sara@gmail.com", age: 24, membershipType: "premium" },
    { name: "Nabil", email: "nabil@gmail.com", age: 21, membershipType: "elite" },
    { name: "Rafi", email: "rafi@gmail.com", age: 23, membershipType: "premium" },
    { name: "Tania", email: "tania@gmail.com", age: 20, membershipType: "basic" }
  ]);

  const trainers = await Trainer.insertMany([
    { name: "Trainer A", email: "ta@gmail.com", specialization: ["strength"], experienceYears: 3, hourlyRate: 20, certifications: ["CPT"] },
    { name: "Trainer B", email: "tb@gmail.com", specialization: ["yoga"], experienceYears: 2, hourlyRate: 15, certifications: ["RYT200"] },
    { name: "Trainer C", email: "tc@gmail.com", specialization: ["cardio"], experienceYears: 4, hourlyRate: 25 },
    { name: "Trainer D", email: "td@gmail.com", specialization: ["crossfit"], experienceYears: 5, hourlyRate: 30 },
    { name: "Trainer E", email: "te@gmail.com", specialization: ["pilates"], experienceYears: 1, hourlyRate: 12 }
  ]);

  await Workout.insertMany([
    { title: "Workout 1" },
    { title: "Workout 2" },
    { title: "Workout 3" },
    { title: "Scheduled Session", user: users[1]._id, trainer: trainers[0]._id, scheduledAt: new Date(), workoutTypes: ["strength"] },
    { title: "Scheduled Session", user: users[2]._id, trainer: trainers[1]._id, scheduledAt: new Date(), workoutTypes: ["yoga"] }
  ]);

  console.log("Seed done");
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
seed().catch(err => {
  console.error("Seeder error:", err);
  process.exit(1);
});
