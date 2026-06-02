import { createFileRoute } from "@tanstack/react-router";
import { useAppDispatch, useAppSelector } from "@/store";
import { uploadResume, deleteResume } from "@/store/slices/resumesSlice";
import { Button } from "@/components/ui/button";
import { FileText, Upload, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { useRef } from "react";

export const Route = createFileRoute("/_app/resumes")({ component: Resumes });

function Resumes() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(s => s.resumes.items);
  const fileRef = useRef<HTMLInputElement>(null);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      await dispatch(uploadResume({ file: f, tag: "General" })).unwrap();
      toast.success(`Uploaded ${f.name}`);
    } catch (err: any) {
      toast.error(err?.message || "Upload failed");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Resumes</h1>
          <p className="text-sm text-muted-foreground">Manage versions and tag by role</p>
        </div>
        <Button onClick={() => fileRef.current?.click()} className="gap-1.5"><Upload className="size-4" />Upload</Button>
        <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" hidden onChange={onPick} />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(r => (
          <div key={r.id} className="rounded-xl border border-border bg-card p-5 group">
            <div className="flex items-start gap-3">
              <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center"><FileText className="size-5" /></div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.tag} · v{r.version} · {format(new Date(r.uploadedAt), "MMM d")}</div>
              </div>
              <button onClick={() => { dispatch(deleteResume(r.id)); toast.success("Deleted"); }}
                className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100">
                <Trash2 className="size-4" />
              </button>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-muted-foreground">ATS score</span>
                <span className="font-medium tabular-nums">{r.atsScore}/100</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className={`h-full rounded-full ${r.atsScore >= 80 ? "bg-success" : r.atsScore >= 65 ? "bg-warning" : "bg-destructive"}`}
                  style={{ width: `${r.atsScore}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
