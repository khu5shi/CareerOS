import mongoose from "mongoose";
const { Schema, model, Types } = mongoose;

const ReminderSchema = new Schema({
  user: { type: Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["followup", "interview", "reapply"], default: "followup" },
  dueAt: { type: Date, required: true, index: true },
  application: { type: Types.ObjectId, ref: "Application" },
  done: { type: Boolean, default: false },
}, { timestamps: true });

export default model("Reminder", ReminderSchema);
