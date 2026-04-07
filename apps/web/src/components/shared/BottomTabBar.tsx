"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard" },
  { key: "monitor", label: "Monitor", href: "/monitor" },
  { key: "training", label: "Training", href: "/training" },
  { key: "profile", label: "Profile", href: "/profile" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export interface BottomTabBarProps {
  activeTab?: TabKey;
  className?: string;
}

/**
 * 4탭 하단 네비게이션
 * S02: 정확히 Dashboard / Monitor / Training / Profile
 * 추가 탭 금지 — UI-SPEC.md 준수
 *
 * activeTab을 주지 않으면 pathname으로 자동 감지
 */
export function BottomTabBar({ activeTab, className }: BottomTabBarProps) {
  const pathname = usePathname();
  const resolved =
    activeTab ?? TABS.find((t) => pathname.startsWith(t.href))?.key ?? "dashboard";

  return (
    <nav
      aria-label="메인 네비게이션"
      className={cn(
        "fixed bottom-0 left-1/2 z-50 flex w-full max-w-[430px] -translate-x-1/2 items-center justify-around border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] pt-spacing-2",
        className,
      )}
    >
      {TABS.map((tab) => {
        const isActive = resolved === tab.key;
        return (
          <Link
            key={tab.key}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-spacing-1 text-caption font-medium transition-colors duration-fast",
              isActive ? "text-accent" : "text-text-secondary",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full transition-colors duration-fast",
                isActive ? "bg-accent" : "bg-border",
              )}
            />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
