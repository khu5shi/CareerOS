import { createFileRoute } from "@tanstack/react-router";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useDroppable, useSensor, useSensors } from "@dnd-kit/core";
import { useDraggable } from "@dnd-kit/core";
import { useAppDispatch, useAppSelector } from "@/store";
import { updateStatus } from "@/store/slices/applicationsSlice";
import { AppStatus, JobApplication } from "@/lib/mockData";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/kanban")({ component: Kanban });

const COLUMNS: { id: AppStatus; label: string; accent: string }[] = [
  { id: "wishlist", label: "Wishlist", accent: "bg-muted-foreground/40" },
  { id: "applied", label: "Applied", accent: "bg-info" },
  { id: "oa", label: "OA", accent: "bg-warning" },
  { id: "interview", label: "Interview", accent: "bg-primary" },
  { id: "offer", label: "Offer", accent: "bg-success" },
  { id: "rejected", label: "Rejected", accent: "bg-destructive" },
];

function Kanban() {
  const dispatch = useAppDispatch();
  const apps = useAppSelector(s => s.applications.items);
  const query = useAppSelector(s => s.applications.query);
  const [dragging, setDragging] = useState<JobApplication | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const filtered = query
    ? apps.filter(a => a.company.toLowerCase().includes(query.toLowerCase()) || a.role.toLowerCase().includes(query.toLowerCase()))
    : apps;

  const onDragStart = (e: DragStartEvent) => {
    const app = apps.find(a => a.id === e.active.id);
    if (app) setDragging(app);
  };

  const onDragEnd = (e: DragEndEvent) => {
    setDragging(null);
    if (!e.over) return;
    const newStatus = e.over.id as AppStatus;
    const app = apps.find(a => a.id === e.active.id);
    if (app && app.status !== newStatus) {
      dispatch(updateStatus({ id: app.id, status: newStatus }));
      toast.success(`Moved to ${newStatus}`);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Kanban</h1>
        <p className="text-sm text-muted-foreground">Drag cards across columns to update status.</p>
      </div>
      <DndContext sensors={sensors} onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {COLUMNS.map(col => {
            const items = filtered.filter(a => a.status === col.id);
            return <Column key={col.id} {...col} items={items} />;
          })}
        </div>
        <DragOverlay>
          {dragging && <Card app={dragging} dragging />}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

function Column({ id, label, accent, items }: { id: AppStatus; label: string; accent: string; items: JobApplication[] }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef}
      className={`rounded-xl border bg-card/50 p-3 min-h-[400px] transition-colors ${isOver ? "border-primary bg-accent/30" : "border-border"}`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${accent}`} />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">{items.length}</span>
      </div>
      <div className="space-y-2">
        {items.map(a => <Card key={a.id} app={a} />)}
      </div>
    </div>
  );
}

function Card({ app, dragging }: { app: JobApplication; dragging?: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: app.id });
  return (
    <motion.div layout
      ref={setNodeRef} {...attributes} {...listeners}
      className={`rounded-lg border border-border bg-card p-3 cursor-grab active:cursor-grabbing ${
        isDragging ? "opacity-30" : ""
      } ${dragging ? "shadow-lg" : "hover:border-primary/40"}`}>
      <div className="flex items-center gap-2 mb-1.5">
        <div className="size-5 rounded bg-accent grid place-items-center font-mono text-[10px]">{app.company[0]}</div>
        <span className="text-xs font-medium truncate">{app.company}</span>
      </div>
      <div className="text-sm font-medium truncate">{app.role}</div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>{app.location}</span>
        <span>{app.salary}</span>
      </div>
    </motion.div>
  );
}
