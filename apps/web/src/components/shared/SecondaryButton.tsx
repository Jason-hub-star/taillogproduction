import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function SecondaryButton({
  children,
  className,
  loading,
  disabled,
  ...props
}: SecondaryButtonProps) {
  return (
    <button
      className={cn(
        "w-full rounded-md border border-border bg-surface px-spacing-5 py-spacing-3 font-heading text-body font-semibold text-text-primary",
        "transition-all duration-fast ease-standard",
        "hover:bg-surface-soft active:scale-[0.98]",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-flex items-center gap-spacing-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-text-secondary/30 border-t-text-secondary" />
          처리 중...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
