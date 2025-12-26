const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    specialization: {
      type: [String],
      enum: ["yoga", "cardio", "strength", "pilates", "crossfit"],
      default: []
    },
    experienceYears: { type: Number, min: 1, default: 1 },
    hourlyRate: { type: Number, required: true, min: 10 },
    available: { type: Boolean, default: true },
    certifications: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trainer", trainerSchema);
