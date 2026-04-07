"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "데모에서는 무엇을 볼 수 있나요?",
    answer:
      "프리셋 강아지 데이터로 Dashboard, Monitor, Training 흐름을 바로 체험할 수 있습니다.",
  },
  {
    question: "일반 로그인 후 바로 대시보드로 가나요?",
    answer:
      "기본 설문이 비어 있으면 온보딩으로, 완료되어 있으면 바로 대시보드로 이동합니다.",
  },
  {
    question: "가족 공동관리는 왜 중요한가요?",
    answer:
      "여러 보호자가 같은 강아지를 돌볼 때 기록과 판단 기준을 하나로 맞추는 경험이 중요하기 때문입니다.",
  },
] as const;

export function LandingFAQ() {
  const [openItem, setOpenItem] = useState(0);

  return (
    <section className="bg-gray-50/50 py-24">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <motion.div
            whileHover={{ y: -2, scale: 1.015 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-700"
          >
            <HelpCircle className="h-4 w-4" />
            <span>궁금한 점이 있으신가요?</span>
          </motion.div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl break-keep">
            자주 묻는 질문
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-3xl bg-white p-4 shadow-xl shadow-gray-200/50 md:p-8"
        >
          {faqs.map((item, index) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              whileHover={{ x: 2 }}
              className="group border-b border-gray-100 px-2 py-6 last:border-0"
            >
              <button
                type="button"
                onClick={() => setOpenItem(openItem === index ? -1 : index)}
                className="flex w-full items-center gap-3 text-left"
              >
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="h-2.5 w-2.5 rounded-full bg-accent/80"
                />
                <span className="flex-1 text-left text-lg font-bold text-gray-900 transition-colors group-hover:text-accent">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform ${
                    openItem === index ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openItem === index ? "auto" : 0,
                  opacity: openItem === index ? 1 : 0,
                  marginTop: openItem === index ? 12 : 0,
                }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <p className="text-base leading-relaxed text-gray-600 break-keep">
                  {item.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
