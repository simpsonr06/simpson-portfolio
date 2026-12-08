import type { ProjectStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Deployed: "border-accent/40 bg-accent/10 text-accent",
  Tested: "border-accent/30 bg-accent/10 text-accent",
  Implemented: "border-accent/25 bg-accent/5 text-foreground",
  Prototype: "border-[#323c35] bg-elevated text-foreground",
  "In development": "border-[#323c35] bg-surface text-muted",
  Concept: "border-border bg-background text-muted",
  Archived: "border-border bg-background text-muted/75",
};

interface StatusBadgeProps {
  status: ProjectStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-wide",
        STATUS_STYLES[status]
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Deployed" || status === "Tested"
            ? "bg-accent"
            : "bg-muted"
        )}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

