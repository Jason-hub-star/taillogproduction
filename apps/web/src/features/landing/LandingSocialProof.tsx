"use client";

import { motion } from "framer-motion";
import { FileText, Star, Users } from "lucide-react";

const items = [
  { value: "영상 분석", label: "상태를 감 대신 근거로 읽기", icon: FileText },
  { value: "가족 공동관리", label: "같은 강아지를 한 흐름으로 관리", icon: Users },
  { value: "다음 행동 제안", label: "분석 뒤 바로 훈련과 코칭 연결", icon: Star },
] as const;

export function LandingSocialProof() {
  return (
    <section className="border-y border-gray-100 bg-white/70 py-10 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 md:flex-row md:justify-center md:gap-16 md:px-6">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold text-gray-900 break-keep">
            Taillog는 기록 앱이 아니라
            <br className="md:hidden" />
            분석과 실행을 연결하는 서비스예요.
          </p>
        </div>

        <div className="hidden h-8 w-px bg-gray-200 md:block" />

        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {items.map((item, index) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="text-center"
            >
              <div className="mb-1 flex items-center justify-center gap-1.5 text-accent">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-gray-500 md:text-sm">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
