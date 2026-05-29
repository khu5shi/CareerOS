import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const signToken = (user) =>
  jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const toPublic = (u) => ({ id: u._id, name: u.name, email: u.email, avatar: u.avatar, role: u.role });

export async function signup(req, res) {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ error: "Email already in use" });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });
  res.json({ user: toPublic(user), token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user?.passwordHash || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({ user: toPublic(user), token: signToken(user) });
}

export async function google(req, res) {
  const { idToken } = req.body;
  const ticket = await googleClient.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
  const p = ticket.getPayload();
  let user = await User.findOne({ email: p.email });
  if (!user) user = await User.create({ name: p.name, email: p.email, avatar: p.picture, googleId: p.sub });
  res.json({ user: toPublic(user), token: signToken(user) });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id);
  res.json({ user: toPublic(user) });
}

export async function forgotPassword(req, res) {
  // TODO: integrate email service (Resend / SES / Nodemailer)
  res.json({ ok: true, message: "If that account exists, a reset link was sent." });
}
