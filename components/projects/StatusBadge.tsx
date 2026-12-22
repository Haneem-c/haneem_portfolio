import type { FeatureStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: FeatureStatus;
}

const statusStyles: Record<FeatureStatus, string> = {
  Implemented: "border-border-strong bg-bg-primary text-text-primary",
  "In Progress": "border-accent/40 bg-accent/5 text-accent",
  Planned: "border-border-subtle bg-bg-surface text-text-muted",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
