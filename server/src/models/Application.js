import mongoose from "mongoose";
const { Schema, model, Types } = mongoose;

const STATUSES = ["wishlist", "applied", "oa", "interview", "offer", "rejected", "ghosted"];

const ApplicationSchema = new Schema({
  user: { type: Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  salary: String,
  location: String,
  source: String,                     // LinkedIn, Indeed, Naukri, Wellfound, Internshala, Referral...
  appliedAt: { type: Date, default: Date.now },
  cooldownUntil: Date,
  status: { type: String, enum: STATUSES, default: "applied", index: true },
  recruiter: { name: String, email: String, linkedin: String },
  notes: String,
  resume: { type: Types.ObjectId, ref: "Resume" },
  attachments: [{ name: String, url: String }],
  description: String,
  jobUrl: String,
  history: [{ status: String, at: { type: Date, default: Date.now } }],
}, { timestamps: true });

export const APP_STATUSES = STATUSES;
export default model("Application", ApplicationSchema);
