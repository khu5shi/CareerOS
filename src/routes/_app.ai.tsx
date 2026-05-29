import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Mail, Users, FileSearch, Lightbulb, MessageSquare, Wand2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/ai")({ component: AI });

const TOOLS = [
  { id: "cold-email", label: "Cold Email", icon: Mail, prompt: "Write a concise cold email to a recruiter at {Company} for {Role}." },
  { id: "referral", label: "Referral Message", icon: Users, prompt: "Write a friendly LinkedIn message asking for a referral at {Company} for {Role}." },
  { id: "summarize", label: "Summarize JD", icon: FileSearch, prompt: "Summarize this job description in 5 bullets and list required skills." },
  { id: "ats", label: "ATS Analysis", icon: Wand2, prompt: "Analyze this resume against this JD. Score it out of 100 and list missing keywords." },
  { id: "skills", label: "Skill Gaps", icon: Lightbulb, prompt: "List 5 skills I'm missing for the role of {Role} and how to learn each." },
  { id: "interview", label: "Interview Prep", icon: MessageSquare, prompt: "Generate 10 likely interview questions for a {Role} at {Company} with model answers." },
];

function AI() {
  const [tool, setTool] = useState(TOOLS[0]);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!input.trim()) { toast.error("Add some context first"); return; }
    setLoading(true);
    // Mocked AI response — connect to backend /api/ai/* endpoints (OpenAI/Gemini) for real output.
    await new Promise(r => setTimeout(r, 900));
    setOutput(
      `[${tool.label} — generated]\n\n` +
      `Hi {Name},\n\nI came across the ${tool.label.toLowerCase()} opportunity and was excited by what your team is building. ` +
      `My experience in ${input.slice(0, 80)}… aligns closely with what you described.\n\n` +
      `Would love 15 minutes this week to chat.\n\nBest,\n{Your Name}\n\n— Connect your OpenAI/Gemini key in the Express backend to enable real generation.`
    );
    setLoading(false);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
          <Sparkles className="size-6 text-primary" /> AI Assistant
        </h1>
        <p className="text-sm text-muted-foreground">Generate emails, prep for interviews, analyze your resume</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {TOOLS.map(t => {
          const Icon = t.icon;
          const active = tool.id === t.id;
          return (
            <button key={t.id} onClick={() => { setTool(t); setOutput(""); }}
              className={`p-3 rounded-lg border text-left transition-all ${
                active ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"
              }`}>
              <Icon className={`size-4 mb-2 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <div className="text-xs font-medium">{t.label}</div>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-5 space-y-3">
          <div className="text-sm font-medium">Context</div>
          <p className="text-xs text-muted-foreground">{tool.prompt}</p>
          <Textarea rows={10} placeholder="Paste the job description, your resume, or background…"
            value={input} onChange={(e) => setInput(e.target.value)} />
          <Button onClick={run} disabled={loading} className="gap-1.5">
            <Sparkles className="size-4" />{loading ? "Generating…" : `Generate ${tool.label}`}
          </Button>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-border bg-card p-5">
          <div className="text-sm font-medium mb-3">Output</div>
          {output
            ? <pre className="text-sm whitespace-pre-wrap font-sans leading-relaxed text-foreground">{output}</pre>
            : <p className="text-sm text-muted-foreground">Your AI-generated content will appear here.</p>}
        </motion.div>
      </div>
    </div>
  );
}
