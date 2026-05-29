import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import Application from "../models/Application.js";

const r = Router();
r.use(authRequired);

r.get("/overview", async (req, res) => {
  const items = await Application.find({ user: req.user.id });
  const total = items.length;
  const by = (s) => items.filter(i => i.status === s).length;
  const responses = items.filter(i => ["oa", "interview", "offer", "rejected"].includes(i.status)).length;
  res.json({
    total, oa: by("oa"), interview: by("interview"), offer: by("offer"), rejected: by("rejected"),
    responseRate: total ? Math.round((responses / total) * 100) : 0,
  });
});

export default r;
