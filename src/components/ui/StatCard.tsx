import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "primary" | "secondary" | "accent";
}

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  variant = "default",
}: StatCardProps) => {
  const variants = {
    default: {
      bg: "bg-card",
      iconBg: "bg-muted",
      iconColor: "text-muted-foreground",
    },
    primary: {
      bg: "bg-primary-light",
      iconBg: "bg-primary",
      iconColor: "text-primary-foreground",
    },
    secondary: {
      bg: "bg-secondary-light",
      iconBg: "bg-secondary",
      iconColor: "text-secondary-foreground",
    },
    accent: {
      bg: "bg-accent-light",
      iconBg: "bg-accent",
      iconColor: "text-accent-foreground",
    },
  };

  const styles = variants[variant];

  return (
    <div className={`${styles.bg} rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold text-card-foreground mt-2">{value}</p>
          {trend && (
            <p
              className={`text-sm mt-2 font-medium ${
                trend.isPositive ? "text-accent" : "text-destructive"
              }`}
            >
              {trend.isPositive ? "+" : "-"}{trend.value}% from last month
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl ${styles.iconBg} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${styles.iconColor}`} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
