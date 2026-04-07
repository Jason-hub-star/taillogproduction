import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function PrimaryButton({
  children,
  className,
  loading,
  disabled,
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      className={cn(
        "w-full rounded-md bg-accent px-spacing-5 py-spacing-3 font-heading text-body font-semibold text-white",
        "transition-all duration-fast ease-standard",
        "hover:bg-accent-strong active:scale-[0.98]",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-flex items-center gap-spacing-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          처리 중...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
