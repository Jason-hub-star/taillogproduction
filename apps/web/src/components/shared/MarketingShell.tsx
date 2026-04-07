import Link from "next/link";
import { cn } from "@/lib/utils";

interface MarketingShellProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

/**
 * 공개 랜딩 전용 셸
 * 앱 뷰포트 폭을 강제하지 않고, 마케팅/소개 화면용 넓은 캔버스를 제공한다.
 */
export function MarketingShell({
  children,
  className,
  contentClassName,
}: MarketingShellProps) {
  return (
    <div className={cn("min-h-dvh bg-white", className)}>
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <Link
            href="/"
            className="font-heading text-body font-extrabold tracking-tight text-gray-900"
          >
            TAILLOG
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-full px-3 py-2 text-xs font-semibold text-gray-500 transition-colors hover:text-gray-900"
            >
              로그인
            </Link>
            <Link
              href="/demo"
              className="rounded-full bg-gray-900 px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              데모 보기
            </Link>
          </div>
        </div>
      </header>

      <main
        className={cn(
          "flex w-full flex-col",
          contentClassName,
        )}
      >
        {children}
      </main>
    </div>
  );
}
