"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function LandingHero() {
  const titleWords = [
    "반려견의",
    "상태,",
    "이제",
    "감이",
    "아닌",
    "데이터로",
    "이해하세요.",
  ];

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-gradient-to-b from-white to-emerald-50/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        whileHover={{ x: -8, y: 6, scale: 1.02 }}
        className="absolute right-[-5%] top-[-10%] h-[600px] w-[600px] rounded-full bg-accent/10 blur-[120px]"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.25, ease: "easeOut" }}
        whileHover={{ x: 8, y: -6, scale: 1.02 }}
        className="absolute bottom-[-10%] left-[-5%] h-[500px] w-[500px] rounded-full bg-sky-200/20 blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center md:px-6">
        <div className="group max-w-5xl space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -2, scale: 1.015 }}
            className="inline-flex cursor-default items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2 text-sm font-bold text-gray-800 shadow-xl shadow-gray-200/40 transition-colors hover:border-accent/50"
          >
            <motion.span
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2 }}
              className="text-accent"
            >
              ●
            </motion.span>
            <span>영상으로 읽는 반려견 상태와 다음 행동</span>
          </motion.div>

          <motion.h1
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="font-heading text-5xl font-black leading-[1.05] tracking-tight text-gray-900 md:text-8xl break-keep"
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={cn(
                  "mr-[0.18em] inline-block transition-transform duration-200",
                  word === "데이터로" &&
                    "relative text-accent group-hover:-translate-y-0.5 group-hover:text-emerald-600",
                )}
              >
                {word}
                {word === "데이터로" ? (
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.8, delay: 1.05 }}
                    className="absolute bottom-2 left-0 -z-10 h-3 rounded-sm bg-accent/20"
                  />
                ) : null}
                {(word === "상태," || word === "아닌") ? <br /> : null}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mx-auto max-w-3xl text-xl font-medium leading-relaxed text-gray-500 md:text-3xl break-keep"
          >
            뭘 기록했는지보다{" "}
            <span className="font-bold text-gray-900 underline decoration-accent decoration-4 underline-offset-4">
              다음에 무엇을 해야 하는지
            </span>
            가 더 중요합니다.
            <br className="hidden md:block" />
            Taillog가 영상을 요약하고, 위험 징후와 훈련 흐름, 가족 공동관리까지 한 번에 정리합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.45 }}
            className="flex flex-col items-center justify-center gap-6 pt-4 sm:flex-row"
          >
            <Link
              href="/login"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent px-10 py-5 text-xl font-bold text-white shadow-2xl shadow-emerald-500/25 transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                로그인 시작
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
            </Link>
            <Link
              href="/demo"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white px-10 py-5 text-xl font-bold text-gray-800 shadow-lg transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                데모 보기
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 translate-y-full bg-accent/8 transition-transform duration-300 group-hover:translate-y-0" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.7 }}
            className="flex flex-col items-center gap-2 text-sm text-gray-400 sm:flex-row sm:justify-center"
          >
            <span className="font-medium">영상 분석</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-medium">AI 코칭 흐름</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-medium">가족 공동관리</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
