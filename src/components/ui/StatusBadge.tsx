import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold",
  {
    variants: {
      status: {
        confirmed: "bg-accent-light text-accent",
        pending: "bg-warning-light text-warning",
        inProgress: "bg-primary-light text-primary",
        rejected: "bg-destructive/10 text-destructive",
        notAvailable: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  label: string;
  className?: string;
}

const StatusBadge = ({ status, label, className }: StatusBadgeProps) => {
  return (
    <span className={cn(statusBadgeVariants({ status }), className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {label}
    </span>
  );
};

export default StatusBadge;
