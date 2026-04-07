import { InfoCard, SectionLabel } from "@/components/shared";

const values = [
  {
    title: "AI 요약",
    description: "오늘 상태를 짧게 이해",
  },
  {
    title: "가족 관리",
    description: "여러 보호자가 함께 기록",
  },
  {
    title: "훈련 연결",
    description: "분석 후 바로 행동 제안",
  },
] as const;

export function LandingValueProps() {
  return (
    <section className="mt-spacing-5 px-spacing-4">
      <InfoCard>
        <SectionLabel>한눈에 보이는 가치</SectionLabel>
        <ul className="mt-spacing-3 space-y-spacing-4">
          {values.map((v) => (
            <li key={v.title} className="flex items-center justify-between">
              <span className="font-heading font-semibold text-body text-text-primary">
                {v.title}
              </span>
              <span className="text-caption text-text-secondary">
                {v.description}
              </span>
            </li>
          ))}
        </ul>
      </InfoCard>
    </section>
  );
}
