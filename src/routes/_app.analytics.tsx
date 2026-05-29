import { createFileRoute } from "@tanstack/react-router";
import { useAppSelector } from "@/store";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StatCard } from "@/components/StatCard";
import { Percent, TrendingUp, Award, Target } from "lucide-react";

export const Route = createFileRoute("/_app/analytics")({ component: Analytics });

const COLORS = ["oklch(0.65 0.2 257)", "oklch(0.7 0.17 152)", "oklch(0.78 0.16 80)", "oklch(0.62 0.22 27)", "oklch(0.66 0 0)"];

function Analytics() {
  const apps = useAppSelector(s => s.applications.items);

  const total = apps.length;
  const responses = apps.filter(a => ["oa", "interview", "offer", "rejected"].includes(a.status)).length;
  const interviews = apps.filter(a => ["interview", "offer"].includes(a.status)).length;
  const offers = apps.filter(a => a.status === "offer").length;

  const responseRate = total ? Math.round((responses / total) * 100) : 0;
  const interviewRate = responses ? Math.round((interviews / responses) * 100) : 0;
  const offerRate = interviews ? Math.round((offers / interviews) * 100) : 0;

  const bySource = Object.entries(apps.reduce<Record<string, number>>((acc, a) => {
    const k = a.source ?? "Other";
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {})).map(([source, count]) => ({ source, count }));

  const byCompany = Object.entries(apps.reduce<Record<string, number>>((acc, a) => {
    acc[a.company] = (acc[a.company] ?? 0) + 1;
    return acc;
  }, {})).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">Your job hunt performance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Response rate" value={`${responseRate}%`} icon={Percent} />
        <StatCard label="Interview rate" value={`${interviewRate}%`} icon={TrendingUp} />
        <StatCard label="Offer rate" value={`${offerRate}%`} icon={Award} />
        <StatCard label="Total tracked" value={total} icon={Target} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium mb-1">Best performing platforms</h3>
          <p className="text-xs text-muted-foreground mb-4">Applications by source</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bySource}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="source" tickLine={false} axisLine={false} className="text-xs" />
                <YAxis tickLine={false} axisLine={false} width={28} className="text-xs" />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="oklch(0.65 0.2 257)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium mb-1">Top companies</h3>
          <p className="text-xs text-muted-foreground mb-4">Where you've applied most</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCompany} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2}>
                  {byCompany.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
