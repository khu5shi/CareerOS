import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import Reminder from "../models/Reminder.js";

const r = Router();
r.use(authRequired);
r.get("/", async (req, res) => res.json({ items: await Reminder.find({ user: req.user.id }).sort({ dueAt: 1 }) }));
r.post("/", async (req, res) => res.json({ item: await Reminder.create({ ...req.body, user: req.user.id }) }));
r.patch("/:id", async (req, res) => res.json({ item: await Reminder.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true }) }));
r.delete("/:id", async (req, res) => { await Reminder.deleteOne({ _id: req.params.id, user: req.user.id }); res.json({ ok: true }); });
export default r;
