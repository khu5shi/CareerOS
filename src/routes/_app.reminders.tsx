import { createFileRoute } from "@tanstack/react-router";
import { useAppDispatch, useAppSelector } from "@/store";
import { addReminder, deleteReminder, toggleReminder } from "@/store/slices/remindersSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Calendar, Repeat, Trash2, Plus, Check } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/reminders")({ component: Reminders });

const ICONS = { followup: Repeat, interview: Calendar, reapply: Bell };

function Reminders() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(s => s.reminders.items);
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reminders</h1>
          <p className="text-sm text-muted-foreground">Follow-ups, interviews, and reapply windows</p>
        </div>
        <NewReminder />
      </div>
      <div className="rounded-xl border border-border bg-card divide-y divide-border">
        {items.map(r => {
          const Icon = ICONS[r.type];
          return (
            <motion.div layout key={r.id} className="flex items-center gap-4 p-4 group">
              <button onClick={() => dispatch(toggleReminder(r.id))}
                className={`size-5 rounded-md border ${r.done ? "bg-success border-success text-success-foreground" : "border-border hover:border-primary"} grid place-items-center`}>
                {r.done && <Check className="size-3" />}
              </button>
              <div className="size-8 rounded-lg bg-accent grid place-items-center text-muted-foreground"><Icon className="size-4" /></div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium truncate ${r.done ? "line-through text-muted-foreground" : ""}`}>{r.title}</div>
                <div className="text-xs text-muted-foreground capitalize">{r.type} · {format(new Date(r.dueAt), "EEE, MMM d 'at' p")}</div>
              </div>
              <button onClick={() => dispatch(deleteReminder(r.id))} className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100">
                <Trash2 className="size-4" />
              </button>
            </motion.div>
          );
        })}
        {items.length === 0 && <div className="py-16 text-center text-sm text-muted-foreground">No reminders yet.</div>}
      </div>
    </div>
  );
}

function NewReminder() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", type: "followup" as const, dueAt: "" });
  const dispatch = useAppDispatch();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button className="gap-1.5"><Plus className="size-4" />Reminder</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>New reminder</DialogTitle></DialogHeader>
        <form onSubmit={(e) => {
          e.preventDefault();
          dispatch(addReminder({ title: form.title, type: form.type, dueAt: new Date(form.dueAt).toISOString() }));
          toast.success("Reminder added");
          setOpen(false);
          setForm({ title: "", type: "followup", dueAt: "" });
        }} className="space-y-3">
          <div className="space-y-1.5"><Label>Title</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v: any) => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="reapply">Reapply</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>When</Label><Input required type="datetime-local" value={form.dueAt} onChange={(e) => setForm({ ...form, dueAt: e.target.value })} /></div>
          </div>
          <DialogFooter><Button type="submit">Save</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
