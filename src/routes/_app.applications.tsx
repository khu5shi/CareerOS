import { createFileRoute } from "@tanstack/react-router";
import { useAppDispatch, useAppSelector } from "@/store";
import { addApplication, deleteApplication, setStatusFilter, updateStatus } from "@/store/slices/applicationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, Trash2, ExternalLink } from "lucide-react";
import { AppStatus } from "@/lib/mockData";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/applications")({ component: Apps });

const STATUSES: AppStatus[] = ["wishlist", "applied", "oa", "interview", "offer", "rejected", "ghosted"];

function Apps() {
  const dispatch = useAppDispatch();
  const { items, query, statusFilter } = useAppSelector(s => s.applications);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(a =>
      (statusFilter === "all" || a.status === statusFilter) &&
      (!q || a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q))
    );
  }, [items, query, statusFilter]);

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Applications</h1>
          <p className="text-sm text-muted-foreground">{filtered.length} of {items.length}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={statusFilter} onValueChange={(v) => dispatch(setStatusFilter(v as AppStatus | "all"))}>
            <SelectTrigger className="w-36 h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {STATUSES.map(s => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <NewApplicationDialog />
        </div>
      </div>

      <motion.div layout className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="hidden md:grid grid-cols-12 px-5 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-secondary/30 border-b border-border">
          <div className="col-span-3">Company / Role</div>
          <div className="col-span-2">Source</div>
          <div className="col-span-2">Location</div>
          <div className="col-span-1">Salary</div>
          <div className="col-span-2">Applied</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        <div className="divide-y divide-border">
          {filtered.map(a => (
            <motion.div layout key={a.id} className="grid grid-cols-12 gap-y-2 px-4 md:px-5 py-3 items-center text-sm hover:bg-accent/40 group">
              <div className="col-span-8 md:col-span-3 flex items-center gap-3 min-w-0">
                <div className="size-8 rounded-md bg-accent grid place-items-center font-mono text-xs shrink-0">{a.company[0]}</div>
                <div className="min-w-0">
                  <div className="font-medium truncate">{a.company}</div>
                  <div className="text-xs text-muted-foreground truncate">{a.role}</div>
                </div>
              </div>
              <div className="hidden md:block col-span-2 text-muted-foreground truncate">{a.source}</div>
              <div className="hidden lg:block md:col-span-2 text-muted-foreground truncate">{a.location}</div>
              <div className="hidden lg:block md:col-span-1 text-muted-foreground tabular-nums">{a.salary}</div>
              <div className="hidden md:block col-span-2 text-muted-foreground">{format(new Date(a.appliedAt), "MMM d, yyyy")}</div>
              <div className="col-span-4 md:col-span-2 flex items-center justify-end gap-1 md:gap-2">
                <Select value={a.status} onValueChange={(v) => dispatch(updateStatus({ id: a.id, status: v as AppStatus }))}>
                  <SelectTrigger className="w-auto h-7 px-2 border-0 bg-transparent shadow-none">
                    <StatusBadge status={a.status} />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map(s => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                {a.jobUrl && <a href={a.jobUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground md:opacity-0 md:group-hover:opacity-100"><ExternalLink className="size-4" /></a>}
                <button onClick={async () => { try { await dispatch(deleteApplication(a.id)).unwrap(); toast.success("Deleted"); } catch (e: any) { toast.error(e?.message || "Failed"); } }} className="text-muted-foreground hover:text-destructive md:opacity-0 md:group-hover:opacity-100">
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="col-span-12 md:hidden text-xs text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 -mt-1">
                <span>{a.source}</span>
                <span>{a.location}</span>
                {a.salary && <span className="tabular-nums">{a.salary}</span>}
                <span>{format(new Date(a.appliedAt), "MMM d")}</span>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="py-16 text-center text-sm text-muted-foreground">No applications match your filters.</div>
          )}
        </div>
      </motion.div>

    </div>
  );
}

function NewApplicationDialog() {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    company: "", role: "", salary: "", location: "Remote", source: "LinkedIn",
    status: "applied" as AppStatus, jobUrl: "", description: "", notes: "",
  });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(addApplication(form)).unwrap();
      toast.success(`Added ${form.company}`);
      setOpen(false);
      setForm({ company: "", role: "", salary: "", location: "Remote", source: "LinkedIn", status: "applied", jobUrl: "", description: "", notes: "" });
    } catch (err: any) {
      toast.error(err?.message || "Failed to save");
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="sm" className="gap-1.5 h-9"><Plus className="size-4" />New application</Button></DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Track a new application</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Company</Label><Input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Role</Label><Input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Salary / CTC</Label><Input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="$150k" /></div>
            <div className="space-y-1.5"><Label>Location</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div className="space-y-1.5">
              <Label>Source</Label>
              <Select value={form.source} onValueChange={(v) => setForm({ ...form, source: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["LinkedIn", "Indeed", "Naukri", "Wellfound", "Internshala", "Referral", "Company Site"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as AppStatus })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5"><Label>Job URL</Label><Input type="url" value={form.jobUrl} onChange={(e) => setForm({ ...form, jobUrl: e.target.value })} placeholder="https://" /></div>
          <div className="space-y-1.5"><Label>Notes</Label><Textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <DialogFooter><Button type="submit">Save application</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
