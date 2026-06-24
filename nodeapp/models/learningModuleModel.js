const mongoose = require("mongoose");

const learningModuleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  durationInHours: { type: Number, required: false },
  format: { type: String, required: false },
  estimatedCompletionTime: { type: Number, required: false },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  resources: { type: [String], default: [] },
  userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("LearningModule", learningModuleSchema);
