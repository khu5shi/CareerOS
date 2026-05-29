import { Router } from "express";
import { body } from "express-validator";
import { signup, login, google, me, forgotPassword } from "../controllers/auth.controller.js";
import { authRequired } from "../middleware/auth.js";

const r = Router();
r.post("/signup", body("email").isEmail(), body("password").isLength({ min: 8 }), signup);
r.post("/login", login);
r.post("/google", google);
r.post("/forgot-password", forgotPassword);
r.get("/me", authRequired, me);
export default r;
