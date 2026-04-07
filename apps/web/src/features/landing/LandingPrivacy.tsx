import { InfoCard, SectionLabel } from "@/components/shared";

export function LandingPrivacy() {
  return (
    <section className="mt-spacing-5 px-spacing-4 pb-spacing-7">
      <InfoCard>
        <SectionLabel>개인정보 원칙</SectionLabel>
        <p className="mt-spacing-2 text-caption text-text-secondary leading-relaxed">
          원본 영상은 최소 기간만 보관하고, 요약 결과와 운영 로그를 우선으로
          다룹니다.
        </p>
      </InfoCard>
    </section>
  );
}
