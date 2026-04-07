"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, Card, CardContent } from "@/components/shared";

const scenarios = [
  {
    title: "심사위원 데모",
    subtitle: "Dashboard -> Monitor -> Training",
    content:
      "짧은 시간 안에도 제품의 핵심 가치가 보이도록, 분석 결과와 다음 행동을 한 화면 흐름으로 보여줍니다.",
    result: "핵심 흐름 즉시 파악",
  },
  {
    title: "일반 보호자",
    subtitle: "기록보다 실행 중심",
    content:
      "무엇이 문제인지 읽고 끝내지 않고, 오늘 바로 시도할 훈련과 루틴까지 자연스럽게 이어집니다.",
    result: "오늘 할 행동이 바로 보임",
  },
  {
    title: "가족 공동관리",
    subtitle: "같은 맥락 공유",
    content:
      "여러 보호자가 메모와 상태 변화를 같은 기준으로 확인해, 대응이 엇갈리지 않도록 설계합니다.",
    result: "공동관리 기준 정렬",
  },
] as const;

export function LandingTestimonials() {
  return (
    <section className="overflow-hidden bg-white py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-sm font-bold text-accent">
            <Star className="h-4 w-4 fill-current" />
            <span>핵심 체험 포인트</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl break-keep">
            발표와 실제 사용에서
            <br />
            모두 이해되는 흐름
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {scenarios.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full border-none bg-emerald-50/20 shadow-xl shadow-gray-100 ring-1 ring-gray-100 transition-[box-shadow] hover:shadow-2xl hover:shadow-accent/5">
                <CardContent className="flex h-full flex-col p-8">
                  <Quote className="mb-4 h-10 w-10 text-accent/20" />

                  <p className="flex-1 break-keep text-gray-700 italic leading-relaxed">
                    "{item.content}"
                  </p>

                  <div className="mb-5 mt-8 inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    {item.result}
                  </div>

                  <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                    <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                      <AvatarFallback>{item.title[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-bold text-gray-900">{item.title}</div>
                      <div className="text-xs font-medium text-gray-500">
                        {item.subtitle}
                      </div>
                    </div>
                    <div className="ml-auto flex gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
