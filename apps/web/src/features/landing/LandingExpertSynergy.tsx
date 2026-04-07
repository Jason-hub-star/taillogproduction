"use client";

import { motion } from "framer-motion";
import { FileText, Stethoscope } from "lucide-react";

export function LandingExpertSynergy() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 flex-1 space-y-6 md:order-1"
          >
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-600">
              <Stethoscope className="h-3 w-3" />
              <span>전문가 상담 대응</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl break-keep">
              설명이 아니라
              <br />
              근거로 대화하세요
            </h2>
            <p className="text-lg leading-relaxed text-gray-600 break-keep">
              "집에서는 언제, 어떤 상황에서 반응하나요?"라는 질문에
              <br />
              기억이 아니라 기록과 분석 결과로 답할 수 있습니다.
              <br />
              Taillog는 상담이나 가족 공유에 바로 보여줄 수 있는 요약 리포트 흐름을
              제공합니다.
            </p>
          </motion.div>

          <div className="relative order-1 w-full max-w-md flex-1 md:order-2">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rotate-2 rounded-xl border border-gray-100 bg-white p-6 shadow-2xl transition-transform duration-500 hover:rotate-0"
            >
              <div className="mb-4 flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <span className="font-bold text-gray-900">Taillog 리포트 샘플</span>
                </div>
                <span className="rounded bg-accent/10 px-2 py-1 text-xs font-bold text-accent">
                  PREVIEW
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <p className="text-[11px] font-bold text-gray-900">루나 행동 리포트</p>
                  <p className="text-[10px] text-gray-500">
                    최근 분석 4건 · 신뢰도 높음
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-md bg-gray-50 p-2">
                    <p className="text-[10px] text-gray-500">주요 자극</p>
                    <p className="text-[10px] font-bold text-gray-900">현관 소음</p>
                  </div>
                  <div className="rounded-md bg-gray-50 p-2">
                    <p className="text-[10px] text-gray-500">주간 변화</p>
                    <p className="text-[10px] font-bold text-emerald-600">안정화</p>
                  </div>
                  <div className="rounded-md bg-gray-50 p-2">
                    <p className="text-[10px] text-gray-500">분석 수</p>
                    <p className="text-[10px] font-bold text-gray-900">4건</p>
                  </div>
                </div>

                <div className="rounded-lg border border-dashed border-gray-200 bg-white p-3">
                  <p className="mb-1 text-[10px] font-bold text-gray-700">AI 인사이트</p>
                  <p className="text-[10px] leading-relaxed text-gray-600">
                    저녁 시간대 반응이 반복되므로 산책 직후 진정 루틴과 소음 대응 훈련을
                    먼저 연결하는 것이 좋습니다.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
