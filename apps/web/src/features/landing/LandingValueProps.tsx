const values = [
  {
    title: "영상 분석",
    description: "상태를 감 대신 근거로 읽기",
  },
  {
    title: "AI 코칭 흐름",
    description: "분석 뒤 바로 훈련과 코칭 연결",
  },
  {
    title: "가족 공동관리",
    description: "같은 강아지를 한 흐름으로 관리",
  },
] as const;

export function LandingValueProps() {
  return (
    <section className="border-y border-gray-100 bg-white/50 py-12 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 md:flex-row md:justify-center md:gap-16 md:px-6">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold text-gray-900 break-keep">
            지금 필요한 건
            <br className="md:hidden" />
            긴 설명보다 바로 보이는 핵심 가치입니다.
          </p>
        </div>

        <div className="hidden h-8 w-px bg-gray-200 md:block" />

        <ul className="grid grid-cols-3 gap-8 md:gap-16">
          {values.map((v) => (
            <li key={v.title} className="text-center">
              <div className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
                {v.title}
              </div>
              <div className="mt-1 text-xs font-medium text-gray-500 md:text-sm">
                {v.description}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
