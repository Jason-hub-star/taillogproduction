"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const closingPoints = [
  "프리셋 데이터로 바로 데모 체험",
  "온보딩 후 즉시 대시보드 연결",
  "가족 단위 기록 흐름까지 준비",
] as const;

export function LandingFinalCta() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gray-900" />
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        whileHover={{ x: 8, y: -6 }}
        className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-sky-300/20 blur-[100px]"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.15 }}
        whileHover={{ x: -10, y: 8 }}
        className="absolute right-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-accent/30 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl space-y-8"
        >
          <motion.div
            whileHover={{ y: -2, scale: 1.015 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-accent backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4" />
            <span>지금 시작하면 바로 체험 가능</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, duration: 0.45 }}
            whileHover={{ y: -2 }}
            className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl break-keep"
          >
            분석 결과와 다음 행동,
            <br />
            <span className="text-accent">Taillog</span>에서 함께 확인하세요.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.45 }}
            className="mx-auto max-w-2xl text-xl text-gray-300 break-keep"
          >
            로그인으로 일반 사용자 흐름을 확인하거나,
            <br className="hidden md:block" />
            데모로 프리셋 강아지 데이터를 바로 체험해보세요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="flex flex-col justify-center gap-4 pt-8 sm:flex-row"
          >
            <Link
              href="/login"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent px-10 py-5 text-xl font-bold text-white shadow-2xl shadow-accent/25 transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                로그인 시작
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
              <span className="absolute inset-y-0 left-[-35%] w-1/3 -skew-x-12 bg-white/20 opacity-0 transition-all duration-500 group-hover:left-[120%] group-hover:opacity-100" />
            </Link>
            <Link
              href="/demo"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/10 px-10 py-5 text-xl font-bold text-white transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                데모 보기
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0" />
              <span className="absolute inset-y-0 left-[-35%] w-1/3 -skew-x-12 bg-white/10 opacity-0 transition-all duration-500 group-hover:left-[120%] group-hover:opacity-100" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.45 }}
            className="flex flex-wrap justify-center gap-6 pt-6 text-sm text-gray-300"
          >
            {closingPoints.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
