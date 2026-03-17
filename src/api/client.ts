  import axios, {
    AxiosInstance,
    AxiosError,
    InternalAxiosRequestConfig,
  } from "axios";
  import type { ApiResponse, ApiError } from "@/types";

  const apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
    headers: { "Content-Type": "application/json" },
  });

  apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => config,
    (error: AxiosError) => Promise.reject(error)
  );

  apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiResponse<unknown>>) => {
      if (error.response) {
        const apiError: ApiError =
          error.response.data?.error ?? {
            code: `HTTP_${error.response.status}`,
            message: getErrorMessage(error.response.status),
          };

        return Promise.reject(apiError);
      }

      return Promise.reject<ApiError>({
        code: "NETWORK_ERROR",
        message: "Unable to connect to server.",
      });
    }
  );

  function getErrorMessage(status: number): string {
    const messages: Record<number, string> = {
      400: "Invalid request.",
      401: "Unauthorized request.",
      403: "Access denied.",
      404: "Resource not found.",
      429: "Too many requests.",
      500: "Server error.",
    };
    return messages[status] || "An unexpected error occurred.";
  }

  export default apiClient;

  export const api = {
    get: <T>(url: string, params?: object) =>
      apiClient.get<ApiResponse<T>>(url, { params }).then((res) => {
        if (!res.data.success) {
          return Promise.reject(res.data.error);
        }
        return res.data;
      }),

    post: <T>(url: string, data?: object) =>
      apiClient.post<ApiResponse<T>>(url, data).then((res) => {
        if (!res.data.success) {
          return Promise.reject(res.data.error);
        }
        return res.data;
      }),

    put: <T>(url: string, data?: object) =>
      apiClient.put<ApiResponse<T>>(url, data).then((res) => {
        if (!res.data.success) {
          return Promise.reject(res.data.error);
        }
        return res.data;
      }),

    patch: <T>(url: string, data?: object) =>
      apiClient.patch<ApiResponse<T>>(url, data).then((res) => {
        if (!res.data.success) {
          return Promise.reject(res.data.error);
        }
        return res.data;
      }),

    delete: <T>(url: string) =>
      apiClient.delete<ApiResponse<T>>(url).then((res) => {
        if (!res.data.success) {
          return Promise.reject(res.data.error);
        }
        return res.data;
      }),
  };
