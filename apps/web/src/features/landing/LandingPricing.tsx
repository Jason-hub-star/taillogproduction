"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Demo",
    price: "0",
    period: "",
    description: "심사위원과 첫 체험에 맞춘 데모 진입",
    features: ["프리셋 강아지 데이터", "Dashboard 체험", "Training 흐름 확인"],
    cta: "데모 보기",
    href: "/demo",
    popular: false,
  },
  {
    name: "MVP",
    price: "지금",
    period: "",
    description: "실제 사용자 흐름과 자동화 가시성을 확인하는 기본 진입",
    features: ["Google / Kakao 로그인", "영상 분석 진입", "가족 공동관리 구조"],
    cta: "로그인 시작",
    href: "/login",
    popular: true,
  },
] as const;

export function LandingPricing() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl break-keep">
            지금 필요한 것은
            <br />
            <span className="text-accent">빠른 체험과 명확한 진입</span>
          </h2>
          <p className="text-lg text-gray-600 break-keep">
            발표용 데모와 실제 로그인 흐름을 둘 다 준비해 둡니다.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                plan.popular
                  ? "z-10 scale-105 border-accent bg-white shadow-xl"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300"
              }`}
            >
              {plan.popular && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent px-4 py-1 text-sm font-bold text-white shadow-lg">
                  <Zap className="mr-1 inline h-4 w-4 fill-current" />
                  추천 진입
                </div>
              )}

              <div className="mb-8">
                <h3 className="mb-2 text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.period ? (
                    <span className="font-medium text-gray-500">{plan.period}</span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm text-gray-500 break-keep">
                  {plan.description}
                </p>
              </div>

              <ul className="mb-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`mt-[2px] h-5 w-5 shrink-0 ${
                        plan.popular ? "text-accent" : "text-gray-400"
                      }`}
                    />
                    <span className="text-sm font-medium text-gray-700 break-keep">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full rounded-xl py-4 text-center text-sm font-bold transition-all ${
                  plan.popular
                    ? "bg-gray-900 text-white hover:bg-gray-800"
                    : "border border-gray-200 bg-white text-gray-900 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
