const Workout = require("../models/workoutModel");
const User = require("../models/userModel");
const Trainer = require("../models/trainerModel");

exports.createWorkout = async (req, res) => {
  const workout = await Workout.create(req.body);
  res.status(201).json(workout);
};

exports.getWorkouts = async (req, res) => {
  const workouts = await Workout.find()
    .populate("user", "name membershipType")
    .populate("trainer", "name specialization")
    .sort({ createdAt: -1 });

  res.json(workouts);
};

exports.scheduleWorkout = async (req, res) => {
  const { userId, trainerId, scheduledAt, workoutTypes, notes } = req.body;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.membershipType === "basic") {
    return res.status(403).json({ message: "Only premium/elite can schedule workouts" });
  }

  const trainer = await Trainer.findById(trainerId);
  if (!trainer) return res.status(404).json({ message: "Trainer not found" });
  if (!trainer.available) return res.status(400).json({ message: "Trainer not available" });

  const workout = await Workout.create({
    title: "Scheduled Session",
    user: userId,
    trainer: trainerId,
    scheduledAt,
    workoutTypes: workoutTypes || [],
    notes: notes || "",
    status: "scheduled"
  });

  res.status(201).json(workout);
};
