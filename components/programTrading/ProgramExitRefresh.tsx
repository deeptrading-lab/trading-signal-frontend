"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// 결과 페이지는 서버에서 저장된 복기 파일만 다시 읽는다. 분봉 조회를 시작하지 않는다.
export function ProgramExitRefresh() {
  const router = useRouter();
  useEffect(() => {
    let remaining = 60;
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      router.refresh();
      if (--remaining === 0) clearInterval(timer);
    }, 5_000);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
