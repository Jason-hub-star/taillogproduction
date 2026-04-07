"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

const mismatches = [
  "영상은 쌓이는데 무엇이 문제인지 바로 읽기 어렵습니다.",
  "훈련 팁을 봐도 우리 강아지 상황에 맞는 다음 행동이 모호합니다.",
  "가족이 함께 돌봐도 메모와 판단 기준이 자주 갈라집니다.",
] as const;

const improvements = [
  "AI가 핵심 장면과 행동 해석을 먼저 요약합니다.",
  "분석 결과에서 바로 훈련과 코칭으로 이어집니다.",
  "같은 강아지를 기준으로 가족이 한 흐름을 공유합니다.",
] as const;

export function LandingProblem() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl break-keep">
            기록은 있는데
            <br />
            <span className="text-accent">다음 행동이 안 보인 적 없으셨나요?</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 break-keep">
            보호자마다 상황도, 강아지마다 반응도 다릅니다.
            <br className="hidden md:block" />
            모두에게 같은 조언보다 우리 강아지 맥락을 먼저 읽는 흐름이 필요합니다.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-gray-200 bg-white p-8 opacity-80 grayscale transition-[transform,box-shadow] hover:shadow-lg"
          >
            <div className="mb-6 flex items-center gap-2 text-gray-500">
              <XCircle className="h-6 w-6" />
              <span className="text-lg font-bold">흩어진 기록</span>
            </div>
            <div className="mb-6 flex aspect-video items-center justify-center rounded-xl bg-gray-200 text-gray-400">
              기록은 쌓이지만
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900 break-keep">
              "그래서 오늘 뭘 해야 하지?"
            </h3>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.06,
                    delayChildren: 0.16,
                  },
                },
              }}
              className="space-y-2"
            >
              {mismatches.map((item) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="text-gray-500 break-keep"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14 }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-3xl border-2 border-accent bg-white p-8 shadow-xl transition-[transform,box-shadow] hover:shadow-2xl"
          >
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.4, scale: 0.94 }}
              whileHover={{ opacity: 0.85, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-x-10 top-6 h-24 rounded-full bg-accent/10 blur-3xl"
            />
            <div className="absolute right-0 top-0 rounded-bl-xl bg-accent px-3 py-1 text-xs font-bold text-white">
              Taillog 솔루션
            </div>
            <div className="mb-6 flex items-center gap-2 text-gray-900">
              <CheckCircle className="h-6 w-6 text-accent" />
              <span className="text-lg font-bold">맥락을 읽는 분석</span>
            </div>
            <motion.div
              whileHover={{ scale: 1.015, y: -2 }}
              transition={{ duration: 0.25 }}
              className="mb-6 rounded-xl bg-emerald-50 p-6"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-accent">
                  인사이트 카드
                </span>
                <span className="text-xs text-gray-500">방금 전</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-gray-800 break-keep">
                "저녁 현관 소음 반응이 높습니다.
                <br />
                오늘은 짧은 진정 루틴과 노즈워크부터 시작해보세요."
              </p>
            </motion.div>
            <h3 className="mb-2 text-xl font-bold text-gray-900 break-keep">
              "시간, 장소, 원인에 맞는 다음 행동"
            </h3>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.06,
                    delayChildren: 0.2,
                  },
                },
              }}
              className="space-y-2"
            >
              {improvements.map((item) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="text-gray-600 break-keep"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
