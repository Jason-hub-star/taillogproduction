const steps = [
  {
    step: "01",
    title: "데모 또는 로그인",
    description: "바로 체험하거나 일반 사용자 흐름으로 들어갑니다.",
  },
  {
    step: "02",
    title: "영상 분석 확인",
    description: "상태 요약과 위험 징후, 핵심 해석을 먼저 읽습니다.",
  },
  {
    step: "03",
    title: "다음 행동 실행",
    description: "훈련, 코칭, 가족 메모 공유까지 이어집니다.",
  },
  {
    step: "04",
    title: "자동화 가시성",
    description: "대시보드에서 자동화 요약과 다음 제안을 확인합니다.",
  },
] as const;

export function LandingFlow() {
  return (
    <section className="relative overflow-hidden bg-gray-900 py-24 text-white">
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,.12)_50%,transparent_100%)]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="mb-16">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Taillog 이용 흐름
          </h2>
          <p className="text-gray-400">
            짧고 명확하게, 결과에서 다음 행동까지 연결합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="relative"
            >
              <div className="mb-4 text-5xl font-black text-accent/25">
                {item.step}
              </div>
              <p className="text-xl font-bold text-accent">
                {item.title}
              </p>
              <p className="mt-2 break-keep leading-relaxed text-gray-400">
                {item.description}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-[2px] w-full translate-x-1/2 bg-gradient-to-r from-accent/25 to-transparent md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
