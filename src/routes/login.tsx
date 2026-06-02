import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppDispatch, useAppSelector } from "@/store";
import { loginThunk, signupThunk } from "@/store/slices/authSlice";
import { Sparkles, KanbanSquare, BarChart3, Bell } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const status = useAppSelector(s => s.auth.status);
  const loading = status === "loading";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (mode === "login") {
        await dispatch(loginThunk({ email, password })).unwrap();
        toast.success("Welcome back!");
      } else {
        await dispatch(signupThunk({ name, email, password })).unwrap();
        toast.success("Account created");
      }
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      toast.error(err?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background text-foreground dark">
      {/* Left — brand */}
      <div className="hidden lg:flex flex-col justify-between p-10 border-r border-border relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative flex items-center gap-2">
          <div className="size-8 rounded-md bg-foreground text-background grid place-items-center font-mono text-sm font-bold">C</div>
          <span className="font-semibold tracking-tight">CareerOS</span>
        </div>
        <div className="relative space-y-6">
          <h1 className="text-4xl font-semibold tracking-tight text-balance">
            The operating system for your job hunt.
          </h1>
          <p className="text-muted-foreground max-w-md text-balance">
            Track every application, automate follow-ups, prep with AI, and save jobs in one click from LinkedIn, Indeed, Naukri, Wellfound, and Internshala.
          </p>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            {[
              { icon: KanbanSquare, label: "Kanban tracker" },
              { icon: BarChart3, label: "Live analytics" },
              { icon: Sparkles, label: "AI assistant" },
              { icon: Bell, label: "Smart reminders" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 text-primary" />{label}
              </div>
            ))}
          </div>
        </div>
        <div className="relative text-xs text-muted-foreground">© CareerOS — built for job seekers</div>
      </div>

      {/* Right — form */}
      <div className="flex items-center justify-center p-6 lg:p-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              {mode === "login" ? "Sign in to CareerOS" : "Create your account"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mode === "login" ? "Welcome back. Let's land that offer." : "Start tracking your job hunt in seconds."}
            </p>
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input id="password" type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" disabled={loading} className="w-full h-10">
              {loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <div className="text-sm text-center text-muted-foreground">
            {mode === "login" ? "No account?" : "Already have one?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="text-foreground hover:underline font-medium">
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
