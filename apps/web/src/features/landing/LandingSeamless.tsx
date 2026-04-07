"use client";

import { motion } from "framer-motion";
import { MessageCircle, Smartphone } from "lucide-react";

export function LandingSeamless() {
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
            설치와 사용은 단순하게
          </h2>
          <p className="text-lg text-gray-600 break-keep">
            로그인, 데모 체험, 알림 흐름까지 한 번에 이해할 수 있습니다.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 p-8 transition-[transform,border-color] hover:border-gray-200 md:p-12"
          >
            <div className="relative z-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-900 shadow-sm">
                <Smartphone className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900 break-keep">
                데모와 로그인 모두 빠르게
              </h3>
              <p className="mb-6 leading-relaxed text-gray-600 break-keep">
                심사위원은 데모로 바로 체험하고, 일반 사용자는 로그인 후 온보딩 상태에
                맞춰 자연스럽게 다음 화면으로 이동합니다.
              </p>
              <div className="inline-flex rounded-full bg-gray-900 px-5 py-2.5 text-sm font-bold text-white">
                로그인과 체험 분리
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl bg-[#FAE100] p-8 transition-transform md:p-12"
          >
            <div className="relative z-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/50 text-[#3C1E1E] backdrop-blur-sm">
                <MessageCircle className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-[#3C1E1E] break-keep">
                자동화 알림 확장 가능
              </h3>
              <p className="mb-8 leading-relaxed text-[#3C1E1E]/80 break-keep">
                현재 MVP는 앱 내 자동화 가시성을 우선 보여주고, 이후 메신저 알림 흐름으로
                확장할 수 있도록 구조를 잡아둡니다.
              </p>
              <div className="inline-block rounded-full bg-white/40 px-4 py-2 text-xs font-bold text-[#3C1E1E]">
                발표 후 확장 레이어
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
