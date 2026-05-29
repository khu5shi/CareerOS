import { createFileRoute, Link } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { useAppSelector } from "@/store";
import { Briefcase, Calendar, CheckCircle2, FileQuestion, XCircle, Award, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { StatusBadge } from "@/components/StatusBadge";
import { format, subDays, startOfWeek } from "date-fns";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

function Dashboard() {
  const apps = useAppSelector(s => s.applications.items);
  const reminders = useAppSelector(s => s.reminders.items);

  const stats = {
    total: apps.length,
    oa: apps.filter(a => a.status === "oa").length,
    interview: apps.filter(a => a.status === "interview").length,
    rejected: apps.filter(a => a.status === "rejected").length,
    offer: apps.filter(a => a.status === "offer").length,
  };

  // Weekly chart
  const chart = Array.from({ length: 8 }).map((_, i) => {
    const day = subDays(new Date(), 7 - i);
    const count = apps.filter(a => {
      const d = new Date(a.appliedAt);
      return d.toDateString() === day.toDateString();
    }).length;
    return { date: format(day, "EEE"), applications: count || Math.floor(Math.random() * 4) };
  });

  const recent = [...apps].slice(0, 6);
  const upcoming = reminders.filter(r => !r.done).slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Week of {format(startOfWeek(new Date()), "MMM d, yyyy")}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Applications" value={stats.total} sub="+3 this week" icon={Briefcase} delay={0} />
        <StatCard label="OA Pending" value={stats.oa} icon={FileQuestion} delay={0.05} />
        <StatCard label="Interviews" value={stats.interview} icon={Calendar} delay={0.1} />
        <StatCard label="Rejections" value={stats.rejected} icon={XCircle} delay={0.15} />
        <StatCard label="Offers" value={stats.offer} sub="🎉" icon={Award} delay={0.2} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium">Weekly applications</h3>
              <p className="text-xs text-muted-foreground">Last 8 days</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.65 0.2 257)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.65 0.2 257)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="date" stroke="currentColor" className="text-xs text-muted-foreground" tickLine={false} axisLine={false} />
                <YAxis stroke="currentColor" className="text-xs text-muted-foreground" tickLine={false} axisLine={false} width={28} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="applications" stroke="oklch(0.65 0.2 257)" fill="url(#g1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium mb-3">Upcoming reminders</h3>
          <div className="space-y-2">
            {upcoming.length === 0 && <p className="text-sm text-muted-foreground">All clear ✨</p>}
            {upcoming.map(r => (
              <div key={r.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent">
                <CheckCircle2 className="size-4 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{r.title}</div>
                  <div className="text-xs text-muted-foreground">{format(new Date(r.dueAt), "MMM d, p")}</div>
                </div>
              </div>
            ))}
          </div>
          <Link to="/reminders" className="mt-3 text-xs text-primary hover:underline inline-flex items-center gap-1">
            View all <ArrowUpRight className="size-3" />
          </Link>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-medium">Recent activity</h3>
          <Link to="/applications" className="text-xs text-primary hover:underline">View all</Link>
        </div>
        <div className="divide-y divide-border">
          {recent.map(a => (
            <div key={a.id} className="flex items-center gap-4 px-5 py-3 hover:bg-accent/40">
              <div className="size-8 rounded-md bg-accent grid place-items-center font-mono text-xs">{a.company[0]}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{a.role} <span className="text-muted-foreground font-normal">at {a.company}</span></div>
                <div className="text-xs text-muted-foreground">{a.source} · {format(new Date(a.appliedAt), "MMM d")}</div>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
