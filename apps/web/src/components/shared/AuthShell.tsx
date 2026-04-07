import Link from "next/link";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 로그인/데모/온보딩 전용 셸
 * 앱 하단탭이나 430px 앱 뷰포트와 분리된 집중형 인증 레이아웃이다.
 */
export function AuthShell({ children, className }: AuthShellProps) {
  return (
    <div className={cn("min-h-dvh bg-bg", className)}>
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-spacing-4 py-spacing-5 md:px-spacing-6 md:py-spacing-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-heading text-body font-extrabold tracking-tight text-text-primary"
          >
            TAILLOG
          </Link>
          <Link
            href="/"
            className="text-caption font-semibold text-text-secondary transition-colors hover:text-text-primary"
          >
            랜딩으로
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center py-spacing-6">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
