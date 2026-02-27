const express = require("express");
const router = express.Router();
const workoutController = require("../controllers/workoutController");

router.post("/", workoutController.createWorkout);
router.get("/", workoutController.getWorkouts);

// scheduling endpoint
router.post("/schedule", workoutController.scheduleWorkout);

module.exports = router;
