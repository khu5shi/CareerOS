import { Router } from "express";
import multer from "multer";
import { authRequired } from "../middleware/auth.js";
import Resume from "../models/Resume.js";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const r = Router();
r.use(authRequired);

r.get("/", async (req, res) => res.json({ items: await Resume.find({ user: req.user.id }).sort({ createdAt: -1 }) }));
r.post("/", upload.single("file"), async (req, res) => {
  // TODO: upload req.file.buffer to S3/Cloudinary and store URL
  const item = await Resume.create({
    user: req.user.id, name: req.file?.originalname ?? req.body.name,
    tag: req.body.tag, url: "https://placeholder", atsScore: 75,
  });
  res.json({ item });
});
r.delete("/:id", async (req, res) => {
  await Resume.deleteOne({ _id: req.params.id, user: req.user.id });
  res.json({ ok: true });
});
export default r;
