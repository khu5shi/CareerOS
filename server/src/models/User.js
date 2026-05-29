import mongoose from "mongoose";
const { Schema, model } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: String,            // empty for Google-only users
  googleId: String,
  avatar: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  fcmTokens: [String],             // Firebase device tokens
}, { timestamps: true });

export default model("User", UserSchema);
