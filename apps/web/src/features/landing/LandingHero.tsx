import Link from "next/link";
import { PrimaryButton, SecondaryButton, TopHeroCard } from "@/components/shared";

export function LandingHero() {
  return (
    <section>
      <TopHeroCard>
        <p className="text-caption font-semibold tracking-tight text-accent-strong uppercase">
          TAILLOG
        </p>
        <h1 className="mt-spacing-2 font-heading text-hero font-extrabold tracking-tight text-text-primary leading-tight">
          영상을 분석하고,
          <br />
          가족이 함께 돌보는
          <br />
          반려 루틴 앱
        </h1>
        <p className="mt-spacing-3 text-body text-text-secondary leading-relaxed">
          AI가 상태를 요약하고 다음 행동을 제안하며, 여러 보호자가 같은 강아지를
          함께 관리할 수 있습니다.
        </p>
        <div className="mt-spacing-5 flex gap-spacing-3">
          <Link href="/login" className="flex-1">
            <PrimaryButton type="button">로그인 시작</PrimaryButton>
          </Link>
          <Link href="/demo" className="flex-1">
            <SecondaryButton type="button">데모 보기</SecondaryButton>
          </Link>
        </div>
      </TopHeroCard>
    </section>
  );
}
