import mongoose from "mongoose";
const { Schema, model, Types } = mongoose;

const ResumeSchema = new Schema({
  user: { type: Types.ObjectId, ref: "User", required: true, index: true },
  name: String,
  tag: String,
  url: String,                       // storage URL (S3/Cloudinary/local)
  atsScore: Number,
  version: { type: Number, default: 1 },
}, { timestamps: true });

export default model("Resume", ResumeSchema);
