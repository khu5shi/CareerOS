import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_app")({
  beforeLoad: () => {
    if (typeof window !== "undefined" && !localStorage.getItem("careeros_token")) {
      throw redirect({ to: "/login" });
    }
  },
  component: () => (<AppShell><Outlet /></AppShell>),
});
