import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppDispatch } from "@/store";
import { loginSuccess } from "@/store/slices/authSlice";
import { Sparkles, KanbanSquare, BarChart3, Bell } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("demo@careeros.app");
  const [password, setPassword] = useState("demo1234");
  const [name, setName] = useState("Demo User");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginSuccess({
      user: { id: "u_1", name: mode === "signup" ? name : email.split("@")[0], email },
      token: "demo-jwt-token",
    }));
    toast.success(mode === "login" ? "Welcome back!" : "Account created");
    navigate({ to: "/dashboard" });
  };

  const googleLogin = () => {
    dispatch(loginSuccess({ user: { id: "u_g", name: "Google User", email: "g.user@gmail.com" }, token: "google-demo-token" }));
    toast.success("Signed in with Google");
    navigate({ to: "/dashboard" });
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

          <Button onClick={googleLogin} variant="outline" className="w-full gap-2 h-10">
            <svg className="size-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-xs"><span className="bg-background px-2 text-muted-foreground">or with email</span></div>
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === "login" && <button type="button" onClick={() => toast.info("Password reset email sent")} className="text-xs text-muted-foreground hover:text-foreground">Forgot?</button>}
              </div>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full h-10">
              {mode === "login" ? "Sign in" : "Create account"}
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
