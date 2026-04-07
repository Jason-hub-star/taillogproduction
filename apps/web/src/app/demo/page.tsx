"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AppShell, TopHeroCard, InfoCard, PrimaryButton, SectionLabel } from "@/components/shared";

export default function DemoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const startDemo = async () => {
    setLoading(true);

    const supabase = createClient();

    // 익명 로그인으로 데모 세션 발급
    const { error } = await supabase.auth.signInAnonymously();

    if (error) {
      console.error("Demo session error:", error.message);
      setLoading(false);
      return;
    }

    // TODO: 프리셋 강아지 데이터 로드 (백엔드 API 연동)
    router.replace("/dashboard");
  };

  return (
    <AppShell>
      <TopHeroCard>
        <p className="text-caption font-semibold text-accent-strong uppercase">
          DEMO
        </p>
        <h1 className="mt-spacing-2 font-heading text-title-1 font-extrabold tracking-tight text-text-primary leading-tight">
          Taillog를
          <br />
          먼저 체험해보세요
        </h1>
        <p className="mt-spacing-3 text-body text-text-secondary leading-relaxed">
          프리셋 강아지 데이터로 대시보드, 모니터, 훈련 기능을 둘러볼 수
          있습니다.
        </p>
      </TopHeroCard>

      <div className="mt-spacing-5 px-spacing-4">
        <PrimaryButton onClick={startDemo} loading={loading}>
          데모 시작하기
        </PrimaryButton>
      </div>

      <div className="mt-spacing-5 px-spacing-4 pb-spacing-7">
        <InfoCard>
          <SectionLabel>안내</SectionLabel>
          <ul className="mt-spacing-2 space-y-spacing-1 text-caption text-text-secondary leading-relaxed">
            <li>데모 세션은 8시간 후 자동 만료됩니다.</li>
            <li>데이터는 저장되지 않습니다.</li>
            <li>언제든 정식 가입으로 전환할 수 있습니다.</li>
          </ul>
        </InfoCard>
      </div>
    </AppShell>
  );
}
