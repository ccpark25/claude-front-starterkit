"use client";

import { QueryClient } from "@tanstack/react-query";

// TanStack Query 클라이언트 설정
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 5분간 데이터를 fresh 상태로 유지
      staleTime: 1000 * 60 * 5,
      // 실패 시 1회 재시도
      retry: 1,
      // 창 포커스 시 자동 리페치
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
