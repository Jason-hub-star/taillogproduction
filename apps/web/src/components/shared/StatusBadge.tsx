import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "info" | "neutral";

interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-success-bg text-success-text",
  warning: "bg-warning-bg text-warning-text",
  info: "bg-surface-info text-accent",
  neutral: "bg-bg text-text-secondary",
};

/**
 * 상태 배지 (pill)
 * S02: 둥근 배지, 작은 텍스트, 색상은 semantic token
 */
export function StatusBadge({
  children,
  variant = "success",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-spacing-1 rounded-pill px-spacing-3 py-spacing-1 text-caption font-semibold",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
