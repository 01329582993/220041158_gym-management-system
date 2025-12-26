require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/userModel");
const Trainer = require("./models/trainerModel");
const Workout = require("./models/workoutModel");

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
