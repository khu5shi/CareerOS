import { createFileRoute } from "@tanstack/react-router";
import { useAppDispatch, useAppSelector } from "@/store";
import { setTheme } from "@/store/slices/uiSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Moon, Sun, Monitor } from "lucide-react";

export const Route = createFileRoute("/_app/settings")({ component: Settings });

function Settings() {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector(s => s.ui);
  const user = useAppSelector(s => s.auth.user);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
      </div>

      <section className="rounded-xl border border-border bg-card p-5 space-y-4">
        <h3 className="font-medium">Profile</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5"><Label>Name</Label><Input defaultValue={user?.name ?? ""} /></div>
          <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={user?.email ?? ""} /></div>
        </div>
        <Button size="sm">Save</Button>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 space-y-4">
        <h3 className="font-medium">Appearance</h3>
        <div className="flex gap-2">
          {[
            { id: "light" as const, icon: Sun, label: "Light" },
            { id: "dark" as const, icon: Moon, label: "Dark" },
          ].map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => dispatch(setTheme(id))}
              className={`flex-1 p-3 rounded-lg border flex items-center gap-2 text-sm ${
                theme === id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}>
              <Icon className="size-4" />{label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 space-y-2">
        <h3 className="font-medium">Chrome Extension</h3>
        <p className="text-sm text-muted-foreground">
          Save jobs directly from LinkedIn, Indeed, Naukri, Wellfound, and Internshala with one click.
          Build the extension from the <code className="px-1.5 py-0.5 bg-muted rounded text-xs">extension/</code> folder and load it as an unpacked extension in Chrome.
        </p>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 space-y-2">
        <h3 className="font-medium">Backend API</h3>
        <p className="text-sm text-muted-foreground">
          The full Express + MongoDB + JWT + Google OAuth + OpenAI backend lives in <code className="px-1.5 py-0.5 bg-muted rounded text-xs">server/</code>.
          Deploy it (Render, Railway, Fly), then set <code className="px-1.5 py-0.5 bg-muted rounded text-xs">VITE_API_URL</code> here to switch from mock data to live API.
        </p>
      </section>
    </div>
  );
}
