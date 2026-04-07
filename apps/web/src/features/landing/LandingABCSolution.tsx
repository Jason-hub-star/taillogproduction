"use client";

import { motion } from "framer-motion";

export function LandingABCSolution() {
  return (
    <section id="service-intro" className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-0 bg-accent/5" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-accent">
            Taillog Method
          </span>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl break-keep">
            행동 분석의 핵심,
            <span className="text-accent"> ABC 모델</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 break-keep">
            단순 기록이 아니라 상황(A), 행동(B), 결과(C)를 연결해서
            <br className="hidden md:block" />
            문제의 원인을 찾고 다음 행동을 제안합니다.
          </p>
        </motion.div>

        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            whileHover={{ y: -5 }}
            className="group w-full flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] hover:border-accent hover:shadow-lg"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-500 transition-colors group-hover:bg-accent group-hover:text-white">
              A
            </div>
            <h3 className="mb-2 text-lg font-bold">Antecedent (상황)</h3>
            <p className="text-sm text-gray-500 break-keep">"저녁 현관 소리가 들렸을 때"</p>
          </motion.div>

          <div className="rotate-90 text-gray-300 md:rotate-0">→</div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            whileHover={{ y: -5 }}
            className="group w-full flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] hover:border-accent hover:shadow-lg"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
              B
            </div>
            <h3 className="mb-2 text-lg font-bold">Behavior (행동)</h3>
            <p className="text-sm text-gray-500 break-keep">"현관 쪽으로 달려가며 크게 짖음"</p>
          </motion.div>

          <div className="rotate-90 text-gray-300 md:rotate-0">→</div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22 }}
            whileHover={{ y: -5 }}
            className="group w-full flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] hover:border-accent hover:shadow-lg"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-500 transition-colors group-hover:bg-sky-500 group-hover:text-white">
              C
            </div>
            <h3 className="mb-2 text-lg font-bold">Consequence (결과)</h3>
            <p className="text-sm text-gray-500 break-keep">"보호자가 달래며 반응을 멈추게 함"</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.28, duration: 0.45 }}
          className="relative mx-auto mt-12 max-w-2xl rounded-2xl bg-gray-900 p-6 text-white"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-white">
            AI 코치 인사이트
          </div>
          <p className="text-center font-medium break-keep">
            "짖은 직후 바로 달래면 반응이 강화될 수 있어요. 먼저 진정 루틴이나 자리
            지키기 같은 대체 행동을 연결해보세요."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
