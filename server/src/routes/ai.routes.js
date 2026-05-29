import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import * as ai from "../controllers/ai.controller.js";

const r = Router();
r.use(authRequired);
r.post("/cold-email", ai.coldEmail);
r.post("/referral", ai.referral);
r.post("/summarize-jd", ai.summarizeJD);
r.post("/ats-analysis", ai.atsAnalysis);
r.post("/skill-gaps", ai.skillGaps);
r.post("/interview-prep", ai.interviewPrep);
r.post("/followup", ai.followup);
export default r;
