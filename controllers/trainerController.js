const Trainer = require("../models/trainerModel");

exports.createTrainer = async (req, res) => {
  const trainer = await Trainer.create(req.body);
  res.status(201).json(trainer);
};

exports.getTrainers = async (req, res) => {
  const filter = {};
  if (req.query.available !== undefined) filter.available = req.query.available === "true";
  if (req.query.specialization) filter.specialization = req.query.specialization; // matches array contains

  const trainers = await Trainer.find(filter).sort({ createdAt: -1 });
  res.json(trainers);
};

exports.getTrainer = async (req, res) => {
  const trainer = await Trainer.findById(req.params.id);
  if (!trainer) return res.status(404).json({ message: "Trainer not found" });
  res.json(trainer);
};

exports.updateTrainer = async (req, res) => {
  const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!trainer) return res.status(404).json({ message: "Trainer not found" });
  res.json(trainer);
};

exports.deleteTrainer = async (req, res) => {
  const trainer = await Trainer.findByIdAndDelete(req.params.id);
  if (!trainer) return res.status(404).json({ message: "Trainer not found" });
  res.json({ message: "Deleted" });
};
