import OpenAI from "openai";

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

async function generate(prompt, system) {
  if (!openai) return { text: "[Set OPENAI_API_KEY to enable AI generation]" };
  const r = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
  });
  return { text: r.choices[0].message.content };
}

export const coldEmail = (req, res) => generate(req.body.context, "You write concise, friendly cold emails to recruiters.").then(r => res.json(r));
export const referral = (req, res) => generate(req.body.context, "You write polite LinkedIn referral request messages.").then(r => res.json(r));
export const summarizeJD = (req, res) => generate(req.body.context, "Summarize job descriptions in 5 bullets and list required skills.").then(r => res.json(r));
export const atsAnalysis = (req, res) => generate(req.body.context, "You are an ATS resume reviewer. Score resumes 0-100 vs JD and list missing keywords.").then(r => res.json(r));
export const skillGaps = (req, res) => generate(req.body.context, "List skill gaps and resources to fill them.").then(r => res.json(r));
export const interviewPrep = (req, res) => generate(req.body.context, "Generate likely interview questions with model answers.").then(r => res.json(r));
export const followup = (req, res) => generate(req.body.context, "Write polite follow-up emails to recruiters.").then(r => res.json(r));
