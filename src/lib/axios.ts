import axios from "axios";

// 기본 Axios 인스턴스 생성 (서버/클라이언트 공용)
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 응답 인터셉터: 공통 에러 처리
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      // 인증 만료 시 로그인 페이지로 이동
      window.location.href = "/sign-in";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
