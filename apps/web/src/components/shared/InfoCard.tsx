import { cn } from "@/lib/utils";

interface InfoCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 흰색 정보 카드
 * S02: shadow-card, radius-md, 내부 padding space-4~5
 */
export function InfoCard({ children, className }: InfoCardProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-surface px-spacing-5 py-spacing-4 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
