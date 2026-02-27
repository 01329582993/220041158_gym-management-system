const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true }, // keep your existing fields if different

    // scheduling fields
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer" },
    scheduledAt: { type: Date },
    workoutTypes: { type: [String], default: [] },
    status: { type: String, enum: ["scheduled", "completed", "cancelled"], default: "scheduled" },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
