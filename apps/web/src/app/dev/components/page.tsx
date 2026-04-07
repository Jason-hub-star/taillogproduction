import {
  AppShell,
  TopHeroCard,
  InfoCard,
  StatusBadge,
  BottomTabBar,
  StatBox,
  SectionLabel,
  PrimaryButton,
  SecondaryButton,
  DogAvatarBadge,
} from "@/components/shared";

/**
 * /dev/components — 7개 공통 컴포넌트 시각 검증 페이지
 * Phase 2 검증 게이트용. 프로덕션에서는 제거하거나 숨긴다.
 */
export default function ComponentsDevPage() {
  return (
    <AppShell>
      {/* 1. TopHeroCard */}
      <TopHeroCard>
        <p className="text-caption font-semibold text-accent">
          TAILLOG DEV
        </p>
        <h1 className="mt-spacing-2 font-heading text-hero font-extrabold leading-tight tracking-tight">
          오늘 루나는
          <br />
          차분하게 잘 적응
          <br />
          했어요
        </h1>
        <p className="mt-spacing-3 text-body text-text-secondary">
          S02 민트 히어로 카드 — 옅은 민트→흰 그라데이션
        </p>
      </TopHeroCard>

      <div className="flex flex-col gap-spacing-4 px-spacing-4 pt-spacing-4">
        {/* 2. SectionLabel */}
        <SectionLabel>섹션 라벨</SectionLabel>

        {/* 3. InfoCard */}
        <InfoCard>
          <div className="flex items-start gap-spacing-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-title-2 font-bold text-accent">
              L
            </span>
            <div>
              <p className="text-caption text-text-secondary">
                공동 보호자 메모
              </p>
              <p className="mt-spacing-1 text-body text-text-primary">
                아침 산책 이후 낮잠이 길어졌어요.
              </p>
            </div>
          </div>
        </InfoCard>

        {/* 4. StatBox */}
        <StatBox
          items={[
            { label: "스트레스", value: "낮음" },
            { label: "짖음 변화", value: "-18%" },
          ]}
        />

        {/* 5. StatusBadge 변형 */}
        <div className="flex flex-wrap gap-spacing-2">
          <StatusBadge variant="success">자동화 정상</StatusBadge>
          <StatusBadge variant="warning">주의 필요</StatusBadge>
          <StatusBadge variant="info">분석 완료</StatusBadge>
          <StatusBadge variant="neutral">대기중</StatusBadge>
        </div>

        {/* 6. 에이전트 알림 카드 (InfoCard 활용) */}
        <InfoCard className="bg-surface-soft">
          <SectionLabel>에이전트 알림</SectionLabel>
          <p className="mt-spacing-2 font-heading text-title-2 font-bold leading-snug tracking-tight">
            오늘은 경고 대신 부드러운 칭찬 알림을 보냈어요.
          </p>
          <div className="mt-spacing-3">
            <StatusBadge variant="success">자동화 정상</StatusBadge>
          </div>
        </InfoCard>

        {/* 8. PrimaryButton + SecondaryButton */}
        <SectionLabel>버튼</SectionLabel>
        <div className="flex gap-spacing-3">
          <PrimaryButton>로그인 시작</PrimaryButton>
          <SecondaryButton>데모 보기</SecondaryButton>
        </div>

        {/* 9. DogAvatarBadge */}
        <SectionLabel>아바타 배지</SectionLabel>
        <div className="flex items-center gap-spacing-3">
          <DogAvatarBadge name="루나" size="sm" />
          <DogAvatarBadge name="맥스" size="md" />
          <DogAvatarBadge name="코코" size="lg" />
        </div>
      </div>

      {/* 10. BottomTabBar */}
      <BottomTabBar activeTab="dashboard" />
    </AppShell>
  );
}
