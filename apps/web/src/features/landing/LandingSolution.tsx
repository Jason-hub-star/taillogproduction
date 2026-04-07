"use client";

import { motion } from "framer-motion";
import { Bell, Brain, LineChart } from "lucide-react";

const solutions = [
  {
    icon: Brain,
    title: "AI 코칭",
    desc: "반려견의 현재 상태와 행동 맥락을 바탕으로 다음 행동을 제안합니다.",
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: LineChart,
    title: "데이터 리포트",
    desc: "영상 분석 결과와 변화 흐름을 한 번에 읽을 수 있는 요약을 제공합니다.",
    tone: "bg-sky-100 text-sky-700",
  },
  {
    icon: Bell,
    title: "자동화 알림",
    desc: "리마인더와 가족 공유 흐름까지 연결해 실행이 끊기지 않도록 돕습니다.",
    tone: "bg-amber-100 text-amber-700",
  },
] as const;

export function LandingSolution() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            데이터와 공감이
            <br />
            함께 작동하는 경험
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 break-keep">
            분석 결과만 보여주지 않고, 실제로 다음 행동을 이어갈 수 있게 설계합니다.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {solutions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white p-8 shadow-sm transition-[transform,box-shadow] hover:shadow-xl"
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl text-lg font-bold ${item.tone}`}
              >
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="text-gray-600 break-keep">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
