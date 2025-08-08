// backend/models/Task.js
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  note: { type: String, default: "" },
  priority: { type: String, enum: ["low", "normal", "high"], default: "normal" },
  reminderAt: { type: Date, default: null },
  completed: { type: Boolean, default: false },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
