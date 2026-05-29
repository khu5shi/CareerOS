import Application, { APP_STATUSES } from "../models/Application.js";

export async function list(req, res) {
  const items = await Application.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json({ items });
}
export async function create(req, res) {
  const item = await Application.create({ ...req.body, user: req.user.id });
  res.json({ item });
}
export async function update(req, res) {
  const item = await Application.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json({ item });
}
export async function setStatus(req, res) {
  if (!APP_STATUSES.includes(req.body.status)) return res.status(400).json({ error: "Bad status" });
  const item = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { status: req.body.status, $push: { history: { status: req.body.status } } },
    { new: true }
  );
  res.json({ item });
}
export async function remove(req, res) {
  await Application.deleteOne({ _id: req.params.id, user: req.user.id });
  res.json({ ok: true });
}
