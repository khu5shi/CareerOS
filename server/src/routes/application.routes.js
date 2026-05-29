import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import * as c from "../controllers/application.controller.js";

const r = Router();
r.use(authRequired);
r.get("/", c.list);
r.post("/", c.create);
r.patch("/:id", c.update);
r.patch("/:id/status", c.setStatus);
r.delete("/:id", c.remove);
export default r;
