"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type CallbackState = "processing" | "error";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [state, setState] = useState<CallbackState>("processing");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handleCallback = async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(
        window.location.href,
      );

      if (error) {
        console.error("Auth callback error:", error.message);
        setState("error");
        setErrorMsg(error.message);
        return;
      }

      // TODO Phase 4: survey 완료 여부에 따라 /onboarding/basic 분기
      router.replace("/dashboard");
    };

    handleCallback();
  }, [router]);

  if (state === "error") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg px-spacing-4 text-center">
        <div className="space-y-spacing-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-warning-bg">
            <span className="text-title-1">!</span>
          </div>
          <h2 className="font-heading text-title-2 font-bold text-text-primary">
            로그인에 실패했습니다
          </h2>
          <p className="text-caption text-text-secondary">{errorMsg}</p>
          <button
            onClick={() => router.push("/login")}
            className="rounded-md bg-accent px-spacing-5 py-spacing-3 font-heading text-body font-semibold text-white"
          >
            로그인 페이지로 이동
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg">
      <div className="space-y-spacing-4 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-accent/20 border-t-accent" />
        <p className="font-heading text-body font-semibold text-text-secondary">
          로그인 처리 중...
        </p>
      </div>
    </div>
  );
}
