import { AppStatus } from "@/lib/mockData";

const styles: Record<AppStatus, string> = {
  wishlist: "bg-muted text-muted-foreground border-border",
  applied: "bg-info/10 text-info border-info/20",
  oa: "bg-warning/10 text-warning border-warning/20",
  interview: "bg-primary/10 text-primary border-primary/20",
  offer: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
  ghosted: "bg-muted text-muted-foreground border-border opacity-70",
};

const labels: Record<AppStatus, string> = {
  wishlist: "Wishlist", applied: "Applied", oa: "OA", interview: "Interview",
  offer: "Offer", rejected: "Rejected", ghosted: "Ghosted",
};

export function StatusBadge({ status }: { status: AppStatus }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {labels[status]}
    </span>
  );
}
