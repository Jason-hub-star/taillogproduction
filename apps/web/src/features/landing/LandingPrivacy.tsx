export function LandingPrivacy() {
  return (
    <section className="bg-emerald-50/40 py-16">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 md:grid-cols-2 md:px-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">
            개인정보 원칙
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl break-keep">
            자동화 경험을 보여주되
            <br />
            데이터 노출은 최소화합니다
          </h2>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl bg-white px-5 py-5 shadow-sm ring-1 ring-gray-100">
            <p className="font-semibold text-gray-900">원본 영상은 최소 기간만 다룹니다</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 break-keep">
              Taillog는 원본 영상보다 요약 결과와 운영 로그를 우선하며, 공개 진입에서도 과도한 데이터 노출을 하지 않습니다.
            </p>
          </div>
          <div className="rounded-2xl bg-white px-5 py-5 shadow-sm ring-1 ring-gray-100">
            <p className="font-semibold text-gray-900">데모와 일반 로그인 흐름을 분리합니다</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 break-keep">
              심사위원용 데모 세션은 별도로 발급하고, 일반 사용자는 로그인 후 온보딩 상태에 따라 다음 화면으로 이동합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
