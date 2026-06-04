import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Briefcase, KanbanSquare, BarChart3, FileText, Bell,
  Sparkles, Settings, LogOut, Moon, Sun, Search, Plus, Menu,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { setTheme, toggleTheme } from "@/store/slices/uiSlice";
import { logout } from "@/store/slices/authSlice";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { setQuery, fetchApplications } from "@/store/slices/applicationsSlice";
import { fetchResumes } from "@/store/slices/resumesSlice";
import { fetchReminders } from "@/store/slices/remindersSlice";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/applications", label: "Applications", icon: Briefcase },
  { to: "/kanban", label: "Kanban", icon: KanbanSquare },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/resumes", label: "Resumes", icon: FileText },
  { to: "/reminders", label: "Reminders", icon: Bell },
  { to: "/ai", label: "AI Assistant", icon: Sparkles },
  { to: "/settings", label: "Settings", icon: Settings },
];

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const userState = useAppSelector(s => s.auth.user);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const user = hydrated ? userState : null;
  const location = useLocation();
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5 flex items-center gap-2">
        <div className="size-7 rounded-md bg-foreground text-background grid place-items-center font-mono text-xs font-bold">C</div>
        <span className="font-semibold tracking-tight">CareerOS</span>
      </div>
      <nav className="px-2 py-2 flex-1 space-y-0.5 overflow-y-auto">
        {nav.map(item => {
          const active = location.pathname === item.to || location.pathname.startsWith(item.to + "/");
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} onClick={onNavigate}
              className={`relative flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                active ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}>
              {active && (
                <motion.span layoutId="navdot" className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 bg-primary rounded-r" />
              )}
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="size-8 rounded-full bg-gradient-to-br from-primary to-info grid place-items-center text-xs font-semibold text-primary-foreground">
            {user?.name?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{user?.name ?? "Guest"}</div>
            <div className="text-xs text-muted-foreground truncate">{user?.email ?? "guest@careeros.app"}</div>
          </div>
          <button onClick={() => { dispatch(logout()); navigate({ to: "/login", replace: true }); }} className="text-muted-foreground hover:text-foreground p-1.5 rounded hover:bg-accent">
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(s => s.ui.theme);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hydrate persisted theme after mount (avoids SSR mismatch).
  useEffect(() => {
    const stored = localStorage.getItem("careeros_theme") as "dark" | "light" | null;
    if (stored && stored !== theme) dispatch(setTheme(stored));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Initial data load from backend after the app shell mounts.
  useEffect(() => {
    dispatch(fetchApplications());
    dispatch(fetchResumes());
    dispatch(fetchReminders());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
        <SidebarBody />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 border-b border-border bg-background/80 backdrop-blur flex items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-6">
          {/* Mobile/tablet menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="lg:hidden p-2 -ml-1 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground" aria-label="Open menu">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 bg-sidebar">
              <SidebarBody onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="relative flex-1 max-w-md min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search…"
              className="pl-9 h-9 bg-secondary/40 border-border"
              onChange={(e) => dispatch(setQuery(e.target.value))}
            />
          </div>
          <Link to="/applications" className="hidden sm:block">
            <Button size="sm" className="gap-1.5"><Plus className="size-4" />New</Button>
          </Link>
          <Link to="/applications" className="sm:hidden">
            <Button size="icon" className="size-9"><Plus className="size-4" /></Button>
          </Link>
          <button onClick={() => dispatch(toggleTheme())} className="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground" aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </header>
        <main className="flex-1 p-4 md:p-6 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
