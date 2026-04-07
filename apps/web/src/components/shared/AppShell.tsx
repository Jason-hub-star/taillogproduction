import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

/** 뷰포트 컨테이너 — 모바일 우선, safe-area 대응 */
export function AppShell({ children, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-bg pb-[calc(var(--spacing-7)*2)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
