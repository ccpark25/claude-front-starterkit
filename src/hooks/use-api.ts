"use client";

import { useCallback } from "react";
import { useAuth } from "@clerk/nextjs";
import apiClient from "@/lib/axios";
import type { AxiosRequestConfig } from "axios";

// Clerk 토큰을 자동으로 주입하는 API 훅
export function useApi() {
  const { getToken } = useAuth();

  // 인증 토큰이 포함된 요청 함수 반환
  const request = useCallback(
    async <T>(config: AxiosRequestConfig): Promise<T> => {
      const token = await getToken();
      const response = await apiClient.request<T>({
        ...config,
        headers: {
          ...config.headers,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      return response.data;
    },
    [getToken]
  );

  return { request };
}
