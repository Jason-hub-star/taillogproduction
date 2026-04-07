import { cn } from "@/lib/utils";

interface TopHeroCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 상단 그라데이션 히어로 카드
 * S02: 옅은 민트→흰 배경, 큰 제목, 둥근 배지
 */
export function TopHeroCard({ children, className }: TopHeroCardProps) {
  return (
    <section
      className={cn(
        "rounded-b-lg bg-gradient-to-b from-accent-soft to-surface px-spacing-5 pb-spacing-6 pt-spacing-7",
        className,
      )}
    >
      {children}
    </section>
  );
}
