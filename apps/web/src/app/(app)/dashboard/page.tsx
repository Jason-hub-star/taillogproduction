import { TopHeroCard, SectionLabel } from "@/components/shared";

export default function DashboardPage() {
  return (
    <>
      <TopHeroCard>
        <p className="text-caption font-semibold text-accent-strong">
          오늘의 요약
        </p>
        <h1 className="mt-spacing-2 font-heading text-title-1 font-extrabold tracking-tight text-text-primary">
          Dashboard
        </h1>
        <p className="mt-spacing-3 text-body text-text-secondary">
          Phase 5에서 구현 예정
        </p>
      </TopHeroCard>

      <div className="mt-spacing-5 px-spacing-4">
        <SectionLabel>placeholder</SectionLabel>
        <p className="mt-spacing-2 text-caption text-text-secondary">
          대시보드 콘텐츠가 여기에 들어갑니다.
        </p>
      </div>
    </>
  );
}
