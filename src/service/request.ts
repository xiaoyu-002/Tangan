import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

const request: AxiosInstance = axios.create({
  baseURL: "/api",
  timeout: 10_000,
});

request.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = window.localStorage.getItem("commerce_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers["X-Client"] = "global-commerce-insight";
  return config;
});

request.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    const status = error.response?.status;
    if (status === 401) {
      window.localStorage.removeItem("commerce_token");
    }
    return Promise.reject(error);
  },
);

export default request;
