"use client";

import { motion } from "framer-motion";

const dayLabels = ["월", "화", "수", "목", "금", "토", "일"];
const timeLabels = ["아침", "낮", "저녁", "밤"];

export function LandingBehaviorMap() {
  return (
    <section className="overflow-hidden bg-gray-900 py-24 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-4 md:flex-row md:px-6">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl break-keep">
            히트맵 한 장으로
            <br />
            <span className="bg-gradient-to-r from-accent to-sky-300 bg-clip-text text-transparent">
              언제, 왜 반응하는지
            </span>
            를 보세요
          </h2>
          <p className="text-lg text-gray-300 break-keep">
            색이 진할수록 같은 시간대에 반응이 몰렸다는 뜻입니다.
            <br className="hidden md:block" />
            보호자는 어느 상황을 먼저 바꿔야 하는지 바로 판단할 수 있습니다.
          </p>
          <ul className="space-y-3 pt-2 text-gray-300">
            <li>진한 칸: 반응이 몰린 우선 관리 구간</li>
            <li>연한 칸: 관찰은 필요하지만 우선순위가 낮은 구간</li>
            <li>주간 변화: 지난주 대비 감소/증가 추세 확인</li>
          </ul>
        </div>

        <div className="w-full max-w-md flex-1">
          <motion.div
            className="relative aspect-square rounded-2xl border border-gray-700 bg-gray-800 p-6 shadow-2xl"
            initial={{ rotate: 4, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900" />
            <div className="relative z-10">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-300">
                  최근 3주 행동 히트맵
                </span>
                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                  <span>낮음</span>
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-sm bg-gray-600" />
                    <div className="h-2 w-2 rounded-sm bg-accent/60" />
                    <div className="h-2 w-2 rounded-sm bg-accent" />
                    <div className="h-2 w-2 rounded-sm bg-amber-500" />
                  </div>
                  <span>높음</span>
                </div>
              </div>

              <div className="mb-2 grid grid-cols-7 gap-2">
                {dayLabels.map((d) => (
                  <span key={d} className="text-center text-[10px] text-gray-400">
                    {d}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 49 }).map((_, i) => {
                  const hot = [10, 11, 18, 24, 25, 32].includes(i);
                  const warm = [9, 12, 17, 19, 31, 33, 38, 39].includes(i);
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.008 }}
                      className={`aspect-square rounded-sm ${
                        hot
                          ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.45)]"
                          : warm
                            ? "bg-accent"
                            : "bg-gray-700/50"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {timeLabels.map((t) => (
                  <span key={t} className="text-center text-[10px] text-gray-400">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-accent/30 bg-accent/10 p-3">
                <p className="text-xs font-bold text-accent">해석 예시</p>
                <p className="mt-1 text-xs leading-relaxed text-gray-300 break-keep">
                  금요일 저녁과 토요일 밤 칸이 진하면, 방문자나 외부 소음 자극을 먼저
                  관리하는 것이 효과적입니다.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
