import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

export function StatCard({ label, value, sub, icon: Icon, delay = 0 }: {
  label: string; value: string | number; sub?: string; icon: LucideIcon; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="relative rounded-xl border border-border bg-card p-5 overflow-hidden group"
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{value}</div>
          {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
        </div>
        <div className="size-9 rounded-lg bg-accent grid place-items-center text-muted-foreground group-hover:text-primary transition-colors">
          <Icon className="size-4" />
        </div>
      </div>
    </motion.div>
  );
}
