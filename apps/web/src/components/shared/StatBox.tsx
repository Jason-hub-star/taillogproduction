import { cn } from "@/lib/utils";

interface StatItem {
  label: string;
  value: string;
}

interface StatBoxProps {
  items: [StatItem, StatItem];
  className?: string;
}

/**
 * 2열 통계 박스
 * S02: 두 개의 stat을 나란히 보여주는 카드
 */
export function StatBox({ items, className }: StatBoxProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-spacing-3", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-md bg-surface px-spacing-4 py-spacing-4 shadow-card"
        >
          <p className="text-caption text-text-secondary">{item.label}</p>
          <p className="mt-spacing-1 text-title-1 font-bold tracking-tight text-text-primary">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
