"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { TopHeroCard, InfoCard, SectionLabel } from "@/components/shared";

export function LoginForm() {
  const [loading, setLoading] = useState(false);

  const handleOAuth = async (provider: "google" | "kakao") => {
    setLoading(true);
    const supabase = createClient();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin;

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${siteUrl}/auth/callback`,
      },
    });

    if (error) {
      console.error(`${provider} OAuth error:`, error.message);
      setLoading(false);
    }
  };

  return (
    <>
      <TopHeroCard>
        <p className="text-caption font-semibold text-text-secondary">
          환영합니다
        </p>
        <h1 className="mt-spacing-2 font-heading text-hero font-extrabold tracking-tight text-text-primary leading-tight">
          로그인하고
          <br />
          루나의 오늘을
          <br />
          확인해보세요
        </h1>
        <p className="mt-spacing-3 text-body text-text-secondary leading-relaxed">
          가족 공동관리와 영상 기반 분석을 바로 시작할 수 있습니다.
        </p>
      </TopHeroCard>

      <div className="mt-spacing-5 space-y-spacing-3 px-spacing-4">
        {/* Google */}
        <button
          onClick={() => handleOAuth("google")}
          disabled={loading}
          className="flex w-full items-center justify-center gap-spacing-3 rounded-md bg-accent px-spacing-5 py-spacing-3 font-heading text-body font-semibold text-white transition-all duration-fast hover:bg-accent-strong active:scale-[0.98] disabled:opacity-60"
        >
          <GoogleIcon />
          Google로 계속하기
        </button>

        {/* Kakao */}
        <button
          onClick={() => handleOAuth("kakao")}
          disabled={loading}
          className="flex w-full items-center justify-center gap-spacing-3 rounded-md bg-kakao-bg px-spacing-5 py-spacing-3 font-heading text-body font-semibold text-kakao-text transition-all duration-fast hover:brightness-95 active:scale-[0.98] disabled:opacity-60"
        >
          <KakaoIcon />
          Kakao로 계속하기
        </button>

        {/* Demo */}
        <Link
          href="/demo"
          className="block w-full rounded-md border border-border bg-surface px-spacing-5 py-spacing-3 text-center font-heading text-body font-semibold text-accent transition-all duration-fast hover:bg-surface-soft active:scale-[0.98]"
        >
          데모로 둘러보기
        </Link>
      </div>

      <div className="mt-spacing-5 px-spacing-4 pb-spacing-7">
        <InfoCard>
          <SectionLabel>안내</SectionLabel>
          <p className="mt-spacing-2 text-caption text-text-secondary leading-relaxed">
            로그인 후 기본 설문이 비어 있으면 온보딩으로, 완료되어 있으면 바로
            대시보드로 이동합니다.
          </p>
        </InfoCard>
      </div>
    </>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09A6.97 6.97 0 0 1 5.49 12c0-.72.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function KakaoIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3C6.477 3 2 6.372 2 10.5c0 2.548 1.631 4.784 4.097 6.153-.161.607-.527 2.083-.605 2.415-.092.396.145.391.306.284.128-.084 2.069-1.39 2.937-1.977C9.573 17.595 10.755 17.75 12 17.75c5.523 0 10-3.372 10-7.25S17.523 3 12 3z"
        fill="#3C1E1E"
      />
    </svg>
  );
}
