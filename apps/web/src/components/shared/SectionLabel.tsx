import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 섹션 헤딩
 * S02: 작은 대문자 라벨, 섹션 구분용
 */
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <h3
      className={cn(
        "text-caption font-semibold uppercase tracking-widest text-text-secondary",
        className,
      )}
    >
      {children}
    </h3>
  );
}
